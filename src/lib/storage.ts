import { ParsedTask } from "./types";

const STORAGE_KEY = "my-little-manager-tasks";

/**
 * LocalStorage에서 모든 태스크 가져오기
 */
export function getTasks(): ParsedTask[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * 태스크 배열을 LocalStorage에 저장
 */
export function saveTasks(tasks: ParsedTask[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * 새 태스크 배열을 기존 태스크에 추가하여 저장
 */
export function addTasks(newTasks: ParsedTask[]): void {
  const existing = getTasks();
  saveTasks([...existing, ...newTasks]);
}

/**
 * 특정 태스크의 완료 상태 토글
 */
export function toggleTask(taskId: string): ParsedTask[] {
  const tasks = getTasks();
  const updated = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks(updated);
  return updated;
}

/**
 * 특정 태스크 삭제
 */
export function deleteTask(taskId: string): ParsedTask[] {
  const tasks = getTasks();
  const updated = tasks.filter((task) => task.id !== taskId);
  saveTasks(updated);
  return updated;
}

/**
 * 모든 태스크 삭제
 */
export function clearAllTasks(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
