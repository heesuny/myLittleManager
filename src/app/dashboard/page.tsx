"use client";

import { useState, useCallback } from "react";
import { ParsedTask, CHILDREN_INFO, Child } from "@/lib/types";
import { getTasks, toggleTask } from "@/lib/storage";
import TaskCard from "@/components/TaskCard";

type DateFilter = "today" | "tomorrow" | "all";
type ChildFilter = "전체" | Child;

function getDateString(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split("T")[0];
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<ParsedTask[]>(() => getTasks());
  const [dateFilter, setDateFilter] = useState<DateFilter>("today");
  const [childFilter, setChildFilter] = useState<ChildFilter>("전체");

  const handleToggle = useCallback((id: string) => {
    const updated = toggleTask(id);
    setTasks(updated);
  }, []);

  const today = getDateString(0);
  const tomorrow = getDateString(1);

  const filteredTasks = tasks.filter((task) => {
    // 날짜 필터
    if (dateFilter === "today" && task.date !== today) return false;
    if (dateFilter === "tomorrow" && task.date !== tomorrow) return false;

    // 아이 필터
    if (childFilter !== "전체" && task.child !== childFilter) return false;

    return true;
  });

  // 미완료 → 완료 순으로 정렬
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return a.date.localeCompare(b.date);
  });

  const completedCount = filteredTasks.filter((t) => t.completed).length;
  const totalCount = filteredTasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* 날짜 필터 탭 */}
      <div className="flex gap-2">
        {([
          { key: "today", label: "📌 오늘" },
          { key: "tomorrow", label: "📅 내일" },
          { key: "all", label: "📋 전체" },
        ] as { key: DateFilter; label: string }[]).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setDateFilter(key)}
            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
              dateFilter === key
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 아이별 필터 */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
        <button
          onClick={() => setChildFilter("전체")}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            childFilter === "전체"
              ? "bg-foreground text-background"
              : "bg-muted text-muted-foreground hover:bg-accent"
          }`}
        >
          전체
        </button>
        {(Object.keys(CHILDREN_INFO) as Exclude<Child, "공통">[]).map((name) => {
          const info = CHILDREN_INFO[name];
          return (
            <button
              key={name}
              onClick={() => setChildFilter(name)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                childFilter === name
                  ? `${info.bgClass} ${info.textClass} ring-2 ring-offset-1`
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
              style={childFilter === name ? { outlineColor: info.color } : {}}
            >
              {info.emoji} {name}
            </button>
          );
        })}
      </div>

      {/* 진행 상황 */}
      {totalCount > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>진행률</span>
            <span className="font-medium">
              {completedCount}/{totalCount} 완료 ({progressPercent}%)
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* 태스크 리스트 */}
      {sortedTasks.length > 0 ? (
        <div className="space-y-2.5">
          {sortedTasks.map((task, index) => (
            <div
              key={task.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TaskCard task={task} onToggle={handleToggle} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 space-y-4">
          <div className="text-5xl">
            {tasks.length === 0 ? "📭" : "🎉"}
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              {tasks.length === 0
                ? "아직 등록된 할 일이 없어요"
                : "이 필터에 해당하는 할 일이 없어요"}
            </p>
            <p className="text-xs text-muted-foreground">
              {tasks.length === 0
                ? "📝 입력 탭에서 알림장을 등록해 보세요!"
                : "다른 날짜나 아이를 선택해 보세요"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
