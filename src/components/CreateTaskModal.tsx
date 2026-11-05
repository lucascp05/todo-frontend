import { useEffect, useRef, useState } from "react";
import { X, Plus } from "lucide-react";
import api from "../services/api";
import toast from "react-hot-toast";
interface Props {
  isOpen: boolean;
  onClose: () => void;
  onTaskCreated: () => void;
}
export function CreateTaskModal({ isOpen, onClose, onTaskCreated }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (isOpen && !el?.open) el?.showModal();
    if (!isOpen) el?.close();
  }, [isOpen]);
  async function submit() {
    if (loading) return;
    if (!title.trim()) {
      toast.error("O título é obrigatório.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/tasks", { title: title.trim(), description });
      setTitle("");
      setDescription("");
      onTaskCreated();
      onClose();
      toast.success("Uma nova ideia ganhou espaço!");
    } catch {
      toast.error("Não foi possível criar a tarefa. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="task-modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!loading) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
    >
      <div className="modal-heading">
        <div>
          <p className="eyebrow">TIRE DO PAPEL</p>
          <h2 id="modal-title">Uma nova tarefa</h2>
        </div>
        <button
          className="icon-button"
          disabled={loading}
          aria-label="Fechar formulário"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      <form
        className="task-form"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <label>
          Título
          <input
            autoFocus
            required
            maxLength={255}
            placeholder="O que você quer fazer acontecer?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          Descrição{" "}
          <textarea
            rows={4}
            placeholder="Anote os detalhes, links ou próximos passos..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <small>Comece pequeno. Você pode editar os detalhes depois.</small>
        <button className="primary" disabled={loading} type="submit">
          <Plus size={18} />
          {loading ? "Criando..." : "Criar tarefa"}
        </button>
      </form>
    </dialog>
  );
}
