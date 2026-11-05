import type { Task } from "../types/task";
import { TaskCard } from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";
interface Props {
  title: string;
  tasks: Task[];
  color: string;
  status: string;
  onDelete: () => void;
  onUpdate: () => void;
}
export function KanbanColumn({
  title,
  tasks,
  color,
  status,
  onDelete,
  onUpdate,
}: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  return (
    <section
      ref={setNodeRef}
      className={"kanban-column " + (isOver ? "is-over" : "")}
    >
      <header className="column-heading">
        <span className={"status-dot " + color} />
        <h3>{title}</h3>
        <span className="count">{tasks.length}</span>
      </header>
      <div className="column-tasks">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
        {!tasks.length && (
          <div className="empty-column">
            <span>✧</span>
            <p>Um espaço para suas próximas ideias.</p>
            <small>Crie uma tarefa ou mova um cartão para cá.</small>
          </div>
        )}
      </div>
    </section>
  );
}
