import styles from "./BoardCard.module.css";



type BoardCardProps = {
  id: string;
  title: string;
  isDone?: boolean;
  onDelete: (id: string) => void;
};

export function BoardCard(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  { id, title, isDone, onDelete }: BoardCardProps
) {
  return <div className={ isDone ? styles.isDone : styles.card}>{title}</div>;
}
