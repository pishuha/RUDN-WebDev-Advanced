import styles from "./BoardCard.module.css";



type BoardCardProps = {
  id: string;
  title: string;
  isDone?: boolean;
  onDelete: (id: string) => void;
  onToggle: (id: string, isDone: boolean) => void;
};

export function BoardCard({ id, title, isDone, onDelete, onToggle }: BoardCardProps) {
  return (
    <div className={ isDone ? styles.isDone : styles.card }>
      <button
        className={styles.toggleBtn}
        type="button"
        onClick={() => onToggle(id, !isDone)}
      >
        {isDone ? "✓" : "○"}
      </button>
      <button
        className={styles.deleteBtn}
        type="button"
        onClick={() => { if (window.confirm("Удалить карточку?")) onDelete(id); }}
      >
        ✕
      </button>
      <span className={styles.title}>{title}</span>
    </div>
  );
}
