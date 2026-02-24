"use client";

import { ParsedTask, CHILDREN_INFO, CATEGORY_COLORS, Child } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

interface TaskCardProps {
  task: ParsedTask;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onToggle }: TaskCardProps) {
  const childInfo = task.child !== "공통" ? CHILDREN_INFO[task.child as Exclude<Child, "공통">] : null;
  const catColor = CATEGORY_COLORS[task.category];

  return (
    <div
      className={`
        relative flex items-start gap-3 p-4 rounded-2xl border transition-all duration-300
        ${task.completed
          ? "bg-muted/50 border-muted opacity-60"
          : "bg-card border-border hover:shadow-md hover:border-primary/20"
        }
      `}
    >
      {/* 왼쪽 컬러 바 */}
      <div
        className="absolute left-0 top-3 bottom-3 w-1 rounded-full"
        style={{ backgroundColor: childInfo?.color || "#9CA3AF" }}
      />

      {/* 체크박스 */}
      <div className="pt-0.5 ml-2">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="h-5 w-5 rounded-full border-2"
        />
      </div>

      {/* 내용 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          {/* 아이 이름 */}
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              childInfo ? `${childInfo.bgClass} ${childInfo.textClass}` : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
            }`}
          >
            {childInfo ? `${childInfo.emoji} ${task.child}` : `👨‍👩‍👧‍👦 ${task.child}`}
          </span>

          {/* 카테고리 뱃지 */}
          <Badge
            variant="secondary"
            className={`text-[10px] font-medium px-1.5 py-0 ${catColor.bgClass} ${catColor.textClass} border-0`}
          >
            {task.category}
          </Badge>
        </div>

        {/* 할 일 내용 */}
        <p
          className={`text-sm leading-relaxed ${
            task.completed ? "line-through text-muted-foreground" : "text-foreground"
          }`}
        >
          {task.content}
        </p>

        {/* 날짜 */}
        <p className="text-xs text-muted-foreground mt-1.5">
          📅 {task.date}
        </p>
      </div>
    </div>
  );
}
