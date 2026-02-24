// 아이 이름 타입
export type Child = "지웅" | "봄" | "산" | "지안" | "가을" | "공통";

// 카테고리 타입
export type Category = "준비물" | "과제" | "행사" | "납부";

// AI가 파싱한 할 일 태스크
export interface ParsedTask {
  id: string;
  child: Child;
  date: string; // YYYY-MM-DD
  content: string;
  category: Category;
  completed: boolean;
  createdAt: string;
}

// 아이별 정보 (학년, 색상, 이모지)
export const CHILDREN_INFO: Record<
  Exclude<Child, "공통">,
  {
    grade: string;
    color: string;
    emoji: string;
    bgClass: string;
    textClass: string;
  }
> = {
  지웅: {
    grade: "5학년",
    color: "#3B82F6",
    emoji: "🔵",
    bgClass: "bg-blue-100 dark:bg-blue-900/30",
    textClass: "text-blue-600 dark:text-blue-400",
  },
  봄: {
    grade: "중학생",
    color: "#EC4899",
    emoji: "🌸",
    bgClass: "bg-pink-100 dark:bg-pink-900/30",
    textClass: "text-pink-600 dark:text-pink-400",
  },
  산: {
    grade: "3학년",
    color: "#22C55E",
    emoji: "🌿",
    bgClass: "bg-green-100 dark:bg-green-900/30",
    textClass: "text-green-600 dark:text-green-400",
  },
  지안: {
    grade: "3학년",
    color: "#EAB308",
    emoji: "🌟",
    bgClass: "bg-yellow-100 dark:bg-yellow-900/30",
    textClass: "text-yellow-600 dark:text-yellow-400",
  },
  가을: {
    grade: "유아",
    color: "#F97316",
    emoji: "🍂",
    bgClass: "bg-orange-100 dark:bg-orange-900/30",
    textClass: "text-orange-600 dark:text-orange-400",
  },
};

// 카테고리별 뱃지 색상
export const CATEGORY_COLORS: Record<
  Category,
  { bgClass: string; textClass: string }
> = {
  준비물: {
    bgClass: "bg-blue-100 dark:bg-blue-900/40",
    textClass: "text-blue-700 dark:text-blue-300",
  },
  과제: {
    bgClass: "bg-purple-100 dark:bg-purple-900/40",
    textClass: "text-purple-700 dark:text-purple-300",
  },
  행사: {
    bgClass: "bg-emerald-100 dark:bg-emerald-900/40",
    textClass: "text-emerald-700 dark:text-emerald-300",
  },
  납부: {
    bgClass: "bg-red-100 dark:bg-red-900/40",
    textClass: "text-red-700 dark:text-red-300",
  },
};
