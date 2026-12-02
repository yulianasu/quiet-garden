import { useEffect, useState } from "react";
import { type Habit } from "../components/HabitItem";

const INITIAL_HABITS: Habit[] = [
  { id: 1, title: "Выпить стакан воды", completed: true },
  { id: 2, title: "Погулять 20 минут", completed: false },
  { id: 3, title: "Прочитать 10 страниц", completed: false },
];

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function useGarden() {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const savedHabits = localStorage.getItem("quiet-garden-habits");

    if (savedHabits) {
      try {
        return JSON.parse(savedHabits) as Habit[];
      } catch {
        // Если данные повреждены, вернём начальный список
      }
    }

    return INITIAL_HABITS;
  });

  const [history, setHistory] = useState<Record<string, number>>(() => {
    const savedHistory = localStorage.getItem("quiet-garden-history");

    if (savedHistory) {
      try {
        return JSON.parse(savedHistory) as Record<string, number>;
      } catch {
        // Если данные повреждены, начнём с пустой истории
      }
    }

    return {};
  });

  // Сохраняем привычки при каждом изменении
  useEffect(() => {
    localStorage.setItem("quiet-garden-habits", JSON.stringify(habits));
  }, [habits]);

  // Сбрасываем отметки при наступлении нового дня
  useEffect(() => {
    const checkNewDay = () => {
      const today = getToday();
      const savedDay = localStorage.getItem("quiet-garden-day");

      if (savedDay && savedDay !== today) {
        setHabits((currentHabits) =>
          currentHabits.map((habit) => ({
            ...habit,
            completed: false,
          }))
        );
      }

      localStorage.setItem("quiet-garden-day", today);
    };

    checkNewDay();

    const interval = window.setInterval(checkNewDay, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const completedCount = habits.filter((habit) => habit.completed).length;
  const progress =
    habits.length > 0
      ? Math.round((completedCount / habits.length) * 100)
      : 0;

  // Записываем сегодняшний процент в историю
  useEffect(() => {
    const today = getToday();

    setHistory((currentHistory) => {
      if (currentHistory[today] === progress) return currentHistory;

      const updatedHistory = {
        ...currentHistory,
        [today]: progress,
      };

      localStorage.setItem(
        "quiet-garden-history",
        JSON.stringify(updatedHistory)
      );

      return updatedHistory;
    });
  }, [progress]);

  const toggleHabit = (id: number) => {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const addHabit = (title: string) => {
    setHabits((currentHabits) => [
      ...currentHabits,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);
  };

  const deleteHabit = (id: number) => {
    setHabits((currentHabits) =>
      currentHabits.filter((habit) => habit.id !== id)
    );
  };

  const editHabit = (id: number, newTitle: string) => {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id ? { ...habit, title: newTitle } : habit
      )
    );
  };

  return {
    habits,
    history,
    completedCount,
    progress,
    addHabit,
    toggleHabit,
    editHabit,
    deleteHabit,
  };
}
