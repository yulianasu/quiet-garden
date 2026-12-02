import { useState } from "react";
import { HabitItem, type Habit } from "./HabitItem";

type Filter = "all" | "active" | "completed";

type HabitsSectionProps = {
  habits: Habit[];
  onAdd: (title: string) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
  onDelete: (id: number) => void;
};

export function HabitsSection({
  habits,
  onAdd,
  onToggle,
  onEdit,
  onDelete,
}: HabitsSectionProps) {
  const [newHabit, setNewHabit] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const completedCount = habits.filter((habit) => habit.completed).length;

  const filteredHabits = habits.filter((habit) => {
    if (filter === "active") return !habit.completed;
    if (filter === "completed") return habit.completed;
    return true;
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const title = newHabit.trim();

    if (!title) return;

    onAdd(title);
    setNewHabit("");
  };

  return (
    <section className="habits-section">
      <div className="section-heading">
        <div>
          <p className="section-label">СЕГОДНЯ</p>
          <h2>Задачи на сегодня</h2>
        </div>
        <span className="count">
          {completedCount}/{habits.length}
        </span>
      </div>

      <form className="add-habit" onSubmit={handleSubmit}>
        <input
          type="text"
          value={newHabit}
          onChange={(event) => setNewHabit(event.target.value)}
          placeholder="Например, сделать зарядку"
          aria-label="Название новой привычки"
        />
        <button type="submit">Добавить</button>
      </form>

      <div className="filters">
        <button
          type="button"
          className={filter === "all" ? "filter active" : "filter"}
          onClick={() => setFilter("all")}
        >
          Все
        </button>

        <button
          type="button"
          className={filter === "active" ? "filter active" : "filter"}
          onClick={() => setFilter("active")}
        >
          В процессе
        </button>

        <button
          type="button"
          className={filter === "completed" ? "filter active" : "filter"}
          onClick={() => setFilter("completed")}
        >
          Выполненные
        </button>
      </div>

      <div className="habits-list">
        {filteredHabits.length === 0 && (
          <p className="muted">Пока привычек нет. Добавь первую 🌱</p>
        )}

        {filteredHabits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
