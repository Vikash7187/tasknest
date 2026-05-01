"use client";

import { CheckSquare, Calendar, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";

const myTasks = [
  { id: "T-134", title: "Finalize project permissions matrix", project: "TaskNest", due: "Today", status: "In Progress", priority: "High" },
  { id: "T-139", title: "Prepare sprint review deck", project: "Phoenix", due: "Tomorrow", status: "To Do", priority: "Medium" },
  { id: "T-142", title: "Validate MongoDB backup policy", project: "Orion", due: "May 7", status: "Review", priority: "Critical" },
  { id: "T-148", title: "Update API documentation", project: "Mercury", due: "May 9", status: "To Do", priority: "Low" }
];

const statusStyles: Record<string, string> = {
  "To Do": "bg-slate-100 text-slate-700",
  "In Progress": "bg-violet-100 text-violet-700",
  Review: "bg-amber-100 text-amber-700",
  Completed: "bg-emerald-100 text-emerald-700"
};

const priorityStyles: Record<string, string> = {
  Low: "bg-slate-50 text-slate-500",
  Medium: "bg-blue-50 text-blue-600",
  High: "bg-amber-50 text-amber-600",
  Critical: "bg-red-50 text-red-600"
};

export default function MyTasksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Tasks</h2>
        <p className="text-sm text-slate-500">Your assigned items, deadlines, and current status.</p>
      </div>

      <div className="grid gap-3">
        {myTasks.map((task) => (
          <Card key={task.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-slate-100 p-4 shadow-sm transition hover:border-violet-200">
            <div className="flex items-center gap-4">
              <div className="grid size-10 place-items-center rounded-xl bg-violet-100 text-violet-600">
                <CheckSquare className="size-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{task.id} - {task.project}</p>
                <p className="font-medium text-slate-900">{task.title}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="size-3" /> Due {task.due}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyles[task.priority]}`}>{task.priority}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[task.status]}`}>{task.status}</span>
              <button className="rounded-lg p-1 text-slate-300 hover:bg-slate-100 hover:text-slate-500">
                <MoreHorizontal className="size-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
