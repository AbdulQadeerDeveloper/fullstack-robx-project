"use client";

import { useState } from "react";
import { Task } from "@/types/task";
import { FaEdit, FaTrash } from "react-icons/fa";
import TaskForm from "../Modals/TaskForm";
import Modal from "../Modals/Modal";
import { ACCOUNTS, COLORS } from "@/constants/Data";

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
}

// Priority colors for badge + text
const priorityColors: Record<string, { bg: string; text: string }> = {
  low: { bg: "bg-green-500", text: "text-green-600" },
  normal: { bg: "bg-blue-500", text: "text-blue-600" },
  high: { bg: "bg-orange-400", text: "text-orange-600" },
  urgent: { bg: "bg-red-500", text: "text-red-600" },
};

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (updatedTask: Partial<Task>) => {
    onUpdate({
      ...task,
      ...updatedTask,
      id: task.id,
      assignedTo: updatedTask.assignedTo ?? task.assignedTo,
      comments: updatedTask.comments ?? task.comments ?? "",
    });
    setIsEditing(false);
  };

  return (
    <>
      <div className="p-4 rounded-xl shadow-md bg-white flex flex-col gap-3">
        {/* Priority + Actions */}
        <div className="w-full flex items-center justify-between">
          <span
            className={`w-fit capitalize text-sm font-medium px-4 py-1 rounded-full text-white ${
              priorityColors[task.priority]?.bg || "bg-gray-400"
            }`}
          >
            {task.priority}
          </span>

          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-gray-700 hover:text-blue-500 transition"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-gray-700 hover:text-red-500 transition"
            >
              <FaTrash />
            </button>
          </div>
        </div>

        {/* Title + Description */}
        <h3 className="text-xl font-bold capitalize text-[#232360]">
          {task.title}
        </h3>
        <p className="text-sm xl:text-base font-medium text-gray-600">
          {task.description}
        </p>
        <p className="text-[12px] font-medium text-[#232360] border border-[#E2E2E2] rounded-[3px] px-3 py-1 inline-flex items-center justify-center">
          {new Date(task.dueDate).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>

        <hr className="mt-[2px] border-t border-[#DDE2E4]" />

        {/* Assigned user */}
        <div className="w-full flex items-center gap-2">
          {/* Circle with priority background */}
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium text-white -ml-2 ${
              priorityColors[task.priority]?.bg || "bg-gray-400"
            }`}
          >
            {task.assignedUser?.name?.charAt(0)?.toUpperCase()}
          </div>

          {/* Full name with priority text color */}
          <p
            className={`text-sm font-semibold uppercase ${
              priorityColors[task.priority]?.text || "text-gray-600"
            }`}
          >
            {task.assignedUser?.name || "Unassigned"}
          </p>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)}>
        <TaskForm
          taskId={task.id}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </Modal>
    </>
  );
}
