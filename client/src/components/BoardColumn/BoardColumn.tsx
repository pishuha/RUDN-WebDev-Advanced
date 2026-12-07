import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
  hideDone: boolean;
  onDelete: (id: string) => void;
  onToggle: (id: string, isDone: boolean) => void;
};

export function BoardColumn({ cards, hideDone, onDelete, onToggle }: Props) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению{hideDone ? " (скрыты выполненные)" : ""}</h2>
      <div className={styles.cards}>
        {cards.map((card) => (
          <BoardCard
            key={card.id}
            id={card.id}
            title={card.title}
            isDone={card.isDone}
            onDelete={onDelete}
            onToggle={(id) => onToggle(id, !card.isDone)}
          />
        ))}
      </div>
    </section>
  );
}
