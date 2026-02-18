type DayCardModel = {
  dayNumber: number
}

const DAYS: DayCardModel[] = Array.from({ length: 10 }, (_, idx) => ({ dayNumber: idx + 1 }))

export function DashboardPage() {
  const plannedDays = 0

  return (
    <div className="page">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">10-Day Dashboard</h1>
          <p className="pageSubtitle">Drag ideas into a day when you're ready to schedule.</p>
        </div>

        <div className="statPill" aria-label="Planning progress">
          {plannedDays} of 10 days planned
        </div>
      </div>

      <div className="daysGrid">
        {DAYS.map((d) => (
          <section key={d.dayNumber} className="dayCard" aria-label={`Day ${d.dayNumber}`}>
            <div className="dayCardHeader">
              <div className="dayCardTitle">Day {d.dayNumber}</div>
              <div className="dayCardMeta">
                <div className="metaField">Date: <span className="metaPlaceholder">set later</span></div>
                <div className="metaField">Location: <span className="metaPlaceholder">set later</span></div>
              </div>
            </div>

            <div className="dropZone">
              <div className="emptyState">
                <div className="emptyTitle">No plans yet for this day</div>
                <div className="emptyText">Drag ideas here when you're ready to schedule.</div>
              </div>
            </div>

            <div className="dayCardFooter">
              <span className="muted">0 activities planned</span>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
