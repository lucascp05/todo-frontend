import { useState } from "react";
import type { Task } from "../types/task";
import { Trash2, Pencil, GripVertical, Check, X } from "lucide-react";
import { useDraggable } from "@dnd-kit/core";
import api from "../services/api";
import toast from "react-hot-toast";
interface Props {
  task: Task;
  onDelete: () => void;
  onUpdate: () => void;
}
export function TaskCard({ task, onDelete, onUpdate }: Props) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: task.id, disabled: editing || busy });
  async function update(data: Partial<Task>) {
    if (busy) return;
    setBusy(true);
    try {
      await api.patch("/tasks/" + task.id, data);
      setEditing(false);
      toast.success(
        data.status === "done"
          ? "Mais uma conquista! ✨"
          : "Tarefa atualizada!",
      );
      onUpdate();
    } catch {
      toast.error("Não foi possível atualizar a tarefa.");
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (busy) return;
    setBusy(true);
    try {
      await api.delete("/tasks/" + task.id);
      toast.success("Tarefa removida!");
      onDelete();
    } catch {
      toast.error("Não foi possível remover a tarefa.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <article
      ref={setNodeRef}
      className={"task-card " + (isDragging ? "dragging" : "")}
      style={{
        transform: transform
          ? "translate(" + transform.x + "px," + transform.y + "px)"
          : undefined,
      }}
    >
      {editing ? (
        <form
          className="edit-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (title.trim()) void update({ title: title.trim(), description });
            else toast.error("Informe um título.");
          }}
        >
          <label>
            Título
            <input
              autoFocus
              required
              maxLength={255}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label>
            Descrição
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>
          <div className="card-actions">
            <button className="secondary" disabled={busy} type="submit">
              <Check size={16} />
              Salvar
            </button>
            <button
              className="icon-button"
              disabled={busy}
              type="button"
              aria-label="Cancelar edição"
              onClick={() => setEditing(false)}
            >
              <X size={17} />
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="card-top">
            <span className={"task-label label-" + task.status}>
              {task.status === "done"
                ? "Conquista"
                : task.status === "doing"
                  ? "Em movimento"
                  : "Próximo passo"}
            </span>
            <button
              className="drag-handle"
              aria-label={"Arrastar " + task.title}
              {...attributes}
              {...listeners}
            >
              <GripVertical size={18} />
            </button>
          </div>
          <h4>{task.title}</h4>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div className="card-bottom">
            <select
              disabled={busy}
              aria-label={"Status de " + task.title}
              value={task.status}
              onChange={(e) =>
                void update({ status: e.target.value as Task["status"] })
              }
            >
              <option value="todo">A fazer</option>
              <option value="doing">Em andamento</option>
              <option value="done">Concluída</option>
            </select>
            <div className="card-actions">
              <button
                className="icon-button"
                disabled={busy}
                aria-label={"Editar " + task.title}
                onClick={() => {
                  setTitle(task.title);
                  setDescription(task.description ?? "");
                  setEditing(true);
                  setConfirmDelete(false);
                }}
              >
                <Pencil size={16} />
              </button>
              <button
                className="icon-button danger"
                disabled={busy}
                aria-label={"Excluir " + task.title}
                onClick={() => setConfirmDelete(!confirmDelete)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          {confirmDelete && (
            <div className="delete-confirm">
              <p>Excluir esta tarefa?</p>
              <button
                className="secondary danger"
                disabled={busy}
                onClick={remove}
              >
                Sim, excluir
              </button>
              <button
                className="secondary"
                disabled={busy}
                onClick={() => setConfirmDelete(false)}
              >
                Cancelar
              </button>
            </div>
          )}
        </>
      )}
    </article>
  );
}
