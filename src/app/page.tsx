"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import TaskCard from "@/components/TaskCard";
import { ParsedTask } from "@/lib/types";
import { addTasks } from "@/lib/storage";

export default function InputPage() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState<ParsedTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleParse = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setTasks([]);
    setSaved(false);

    try {
      const res = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "파싱에 실패했습니다.");
        return;
      }

      setTasks(data.tasks || []);
    } catch {
      setError("네트워크 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (tasks.length === 0) return;
    addTasks(tasks);
    setSaved(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 600);
  };

  const handleToggle = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="space-y-5">
      {/* 입력 영역 */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">📋</span>
          <h2 className="text-base font-semibold">알림장 입력</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          학교/학원 알림장 텍스트를 붙여넣으면, AI가 아이별로 정리해 줍니다.
        </p>

        <Textarea
          placeholder={`예시:\n\n[지웅 5학년]\n내일까지 수학 익힘책 32~35쪽 풀어오기\n금요일 현장학습 도시락, 돗자리 준비\n\n[봄 중학교]\n영어 단어 시험 다음 주 월요일\n체육복 가져오기`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-[180px] text-sm leading-relaxed resize-none rounded-xl border-2 border-border/60 focus:border-primary/50 transition-colors"
        />

        <Button
          onClick={handleParse}
          disabled={loading || !text.trim()}
          className="w-full h-12 rounded-xl text-sm font-semibold tracking-wide shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              AI가 분석 중...
            </span>
          ) : (
            "✨ 정리하기"
          )}
        </Button>
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm animate-fade-in-up">
          ⚠️ {error}
        </div>
      )}

      {/* 파싱 결과 미리보기 */}
      {tasks.length > 0 && (
        <div className="space-y-3 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎯</span>
              <h2 className="text-base font-semibold">파싱 결과</h2>
            </div>
            <span className="text-xs text-muted-foreground px-2 py-1 bg-muted rounded-full">
              {tasks.length}건
            </span>
          </div>

          <div className="space-y-2.5">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <TaskCard task={task} onToggle={handleToggle} />
              </div>
            ))}
          </div>

          <Button
            onClick={handleSave}
            disabled={saved}
            variant="secondary"
            className={`w-full h-12 rounded-xl text-sm font-semibold tracking-wide transition-all active:scale-[0.98] ${
              saved
                ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                : "hover:bg-secondary/80"
            }`}
          >
            {saved ? "✅ 저장 완료! 대시보드로 이동 중..." : "💾 저장하기"}
          </Button>
        </div>
      )}

      {/* 빈 상태 안내 */}
      {!loading && tasks.length === 0 && !error && (
        <div className="text-center py-10 space-y-3">
          <div className="text-5xl">🏫</div>
          <p className="text-sm text-muted-foreground">
            알림장 텍스트를 입력하고<br />
            <strong className="text-foreground">[정리하기]</strong> 버튼을 눌러 보세요!
          </p>
          <div className="flex justify-center gap-2 text-xs text-muted-foreground">
            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">🔵 지웅</span>
            <span className="px-2 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full">🌸 봄</span>
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full">🌿 산</span>
            <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full">🌟 지안</span>
            <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full">🍂 가을</span>
          </div>
        </div>
      )}
    </div>
  );
}
