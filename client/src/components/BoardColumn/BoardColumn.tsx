import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import { useBoardFiltersStore } from "../../store/boardFilters";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
  onDelete: (id: string) => void;
  onToggle: (id: string, isDone: boolean) => void;
};

export function BoardColumn({ cards, onDelete, onToggle }: Props) {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);

  const visibleCards = hideDone
    ? cards.filter((card) => !card.isDone)
    : cards;

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {visibleCards.map((card) => (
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
