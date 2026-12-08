import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchCards, deleteCard, toggleCard } from "./api/cards";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { useBoardFiltersStore } from "./store/boardFilters";
import styles from "./App.module.css";

function App() {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const { data: cards, isLoading } = useQuery({
    queryKey: ["cards", hideDone],
    queryFn: () => fetchCards(hideDone),
  });
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, isDone }: { id: string; isDone: boolean }) => toggleCard(id, isDone),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  const onDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const onToggle = (id: string, isDone: boolean) => {
    toggleMutation.mutate({ id, isDone });
  };

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isLoading ? (
            <p>Загрузка…</p>
          ) : (
            <BoardColumn cards={cards || []} hideDone={hideDone} onDelete={onDelete} onToggle={onToggle} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;