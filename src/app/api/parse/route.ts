import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "알림장 텍스트를 입력해 주세요." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "API 키가 설정되지 않았습니다. .env.local에 GOOGLE_GENERATIVE_AI_API_KEY를 설정해 주세요." },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const today = new Date().toISOString().split("T")[0];

    const prompt = `너는 5남매를 키우는 부모의 '천재 비서'야.

아이들 구성:
- 지웅: 초등학교 5학년
- 봄: 중학생
- 산: 초등학교 3학년
- 지안: 초등학교 3학년
- 가을: 유아

오늘 날짜: ${today}

아래는 학교/학원 알림장 텍스트야. 이 텍스트를 분석해서, 각 아이별로 해야 할 일을 정리해 줘.

규칙:
1. "이번 주 금요일", "내일", "다음 주 월요일" 같은 상대 날짜는 오늘 날짜(${today})를 기준으로 절대 날짜(YYYY-MM-DD)로 변환해.
2. 어떤 아이의 알림장인지 명시되지 않으면, 내용에서 추론하거나 "공통"으로 분류해.
3. 카테고리는 반드시 "준비물", "과제", "행사", "납부" 중 하나로 분류해.
4. 반드시 **순수 JSON 배열**만 출력해. 마크다운 코드블록(\`\`\`)이나 설명 텍스트 없이 JSON만 출력해.

출력 형식 (JSON 배열):
[
  {
    "child": "아이 이름 또는 공통",
    "date": "YYYY-MM-DD",
    "content": "할 일 내용",
    "category": "카테고리"
  }
]

알림장 텍스트:
${text}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // JSON 파싱 (마크다운 코드블록 제거)
    const cleaned = responseText
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: "AI 응답을 파싱할 수 없습니다. 다시 시도해 주세요.", raw: responseText },
        { status: 422 }
      );
    }

    // ParsedTask 형태로 변환 (id, completed, createdAt 추가)
    const tasks = Array.isArray(parsed)
      ? parsed.map((item: Record<string, string>, index: number) => ({
          id: `${Date.now()}-${index}`,
          child: item.child || "공통",
          date: item.date || today,
          content: item.content || "",
          category: item.category || "준비물",
          completed: false,
          createdAt: new Date().toISOString(),
        }))
      : [];

    return NextResponse.json({ tasks });
  } catch (error) {
    console.error("Parse API Error:", error);
    return NextResponse.json(
      { error: "알림장 파싱 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
