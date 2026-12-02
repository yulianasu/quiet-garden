type HistorySectionProps = {
  history: Record<string, number>;
};

function getLast7Days() {
  const weekDays = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    days.push({
      key: `${year}-${month}-${day}`,
      label: weekDays[date.getDay()],
      dayNumber: date.getDate(),
      isToday: i === 0,
    });
  }

  return days;
}

export function HistorySection({ history }: HistorySectionProps) {
  const last7Days = getLast7Days();

  return (
    <section className="history-section">
      <div className="section-heading">
        <div>
          <p className="section-label">ПОСЛЕДНИЕ 7 ДНЕЙ</p>
          <h2>История сада</h2>
        </div>
      </div>

      <div className="history-grid">
        {last7Days.map((day) => {
          const value = history[day.key] ?? 0;
          const level =
            value === 100
              ? "full"
              : value >= 50
              ? "medium"
              : value > 0
              ? "low"
              : "empty";

          return (
            <div
              key={day.key}
              className={`history-day ${day.isToday ? "today" : ""}`}
            >
              <span className="history-weekday">{day.label}</span>
              <div className={`history-dot ${level}`}>
                {value === 100 ? "✓" : day.dayNumber}
              </div>
              <span className="history-value">{value}%</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
