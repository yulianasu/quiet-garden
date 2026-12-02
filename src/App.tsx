import { GardenCard } from "./components/GardenCard";
import { HabitsSection } from "./components/HabitsSection";
import { HistorySection } from "./components/HistorySection";
import { useGarden } from "./hooks/useGarden";
import "./App.css";

function App() {
  const {
    habits,
    history,
    completedCount,
    progress,
    addHabit,
    toggleHabit,
    editHabit,
    deleteHabit,
  } = useGarden();
      
  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow"></p>
        <h1>Тихий сад</h1>
        <p className="subtitle">
          Маленькие привычки каждый день превращаются в большой сад.
        </p>
      </header>

      <GardenCard
        progress={progress}
        completedCount={completedCount}
        totalCount={habits.length}
      />

      <HabitsSection
        habits={habits}
        onAdd={addHabit}
        onToggle={toggleHabit}
        onEdit={editHabit}
        onDelete={deleteHabit}
      />  

      <HistorySection history={history} />

    </main>
    
  );
}

export default App;