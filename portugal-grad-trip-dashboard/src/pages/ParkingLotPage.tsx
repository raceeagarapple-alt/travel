export function ParkingLotPage() {
  return (
    <div className="page">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Idea Parking Lot</h1>
          <p className="pageSubtitle">Collect unscheduled ideas here before placing them on the 10-day timeline.</p>
        </div>

        <button className="primaryButton" type="button">
          + Add New Idea
        </button>
      </div>

      <div className="panel">
        <div className="emptyState">
          <div className="emptyTitle">No ideas yet</div>
          <div className="emptyText">Click “+ Add New Idea” to start collecting restaurants, activities, and places.</div>
        </div>
      </div>
    </div>
  )
}
