import { useState } from "react";

export type Habit = {
  id: number;
  title: string;
  completed: boolean;
};

type HabitItemProps = {
  habit: Habit;
  onToggle: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
  onDelete: (id: number) => void;
};

export function HabitItem({
  habit,
  onToggle,
  onEdit,
  onDelete,
}: HabitItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(habit.title);

  const startEditing = () => {
    setDraftTitle(habit.title);
    setIsEditing(true);
  };

  const saveEditing = () => {
    const title = draftTitle.trim();

    if (title) {
      onEdit(habit.id, title);
    }

    setIsEditing(false);
  };

  const cancelEditing = () => {
    setDraftTitle(habit.title);
    setIsEditing(false);
  };

  return (
    <div className="habit-row">
      {isEditing ? (
        <form
          className="habit-edit-form"
          onSubmit={(event) => {
            event.preventDefault();
            saveEditing();
          }}
        >
          <input
            type="text"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") cancelEditing();
            }}
            autoFocus
            aria-label="Новое название привычки"
          />
          <button
            type="submit"
            className="save-edit"
            aria-label="Сохранить"
          >
            ✓
          </button>
          <button
            type="button"
            className="cancel-edit"
            onClick={cancelEditing}
            aria-label="Отменить"
          >
            ✕
          </button>
        </form>
      ) : (
        <>
          <button
            type="button"
            className={`habit ${habit.completed ? "completed" : ""}`}
            onClick={() => onToggle(habit.id)}
          >
            <span className="check">
              {habit.completed ? "✓" : ""}
            </span>

            <span className="habit-title">{habit.title}</span>

            <span className="leaf">
              {habit.completed ? "🌿" : "○"}
            </span>
          </button>

          <button
            type="button"
            className="edit-habit"
            onClick={startEditing}
            aria-label={`Редактировать привычку: ${habit.title}`}
          >
            ✎
          </button>

          <button
            type="button"
            className="delete-habit"
            onClick={() => onDelete(habit.id)}
            aria-label={`Удалить привычку: ${habit.title}`}
          >
            ✕
          </button>
        </>
      )}
    </div>
  );
}
