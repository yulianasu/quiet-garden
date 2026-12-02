import one from "../assets/one.png";
import two from "../assets/two.png";
import three from "../assets/three.png";
import four from "../assets/four.png";
import five from "../assets/five.png";

type GardenCardProps = {
  progress: number;
  completedCount: number;
  totalCount: number;
};

export function GardenCard({
  progress,
  completedCount,
  totalCount,
}: GardenCardProps) {
  const plantStage =
    progress === 100
      ? { image: five, title: "Пышный сад" }
      : progress >= 75
      ? { image: four, title: "Цветение" }
      : progress >= 50
      ? { image: three, title: "Листва" }
      : progress >= 25
      ? { image: two, title: "Рост" }
      : { image: one, title: "Семечко" };

  return (
    <section className="garden-card">
      <p className="section-label">ТВОЙ САД СЕГОДНЯ</p>

      <img
        className="plant-image"
        src={plantStage.image}
        alt={plantStage.title}
      />

      <h2 className="plant-title">{plantStage.title}</h2>

      <div className="garden-progress">
        <strong>{progress}%</strong>
        <span>
          Выполнено {completedCount} из {totalCount}
        </span>
        <p className="garden-message">
          {progress === 100
            ? "Всё сделано, молодец!"
            : "Каждая привычка помогает саду расти"}
        </p>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label="Прогресс привычек за сегодня"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}
