export function ResearchHubPage() {
  return (
    <div className="page">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Research Hub</h1>
          <p className="pageSubtitle">Save articles, videos, and links your family finds. Review them later.</p>
        </div>

        <button className="primaryButton" type="button">
          + Add Resource
        </button>
      </div>

      <div className="panel">
        <div className="emptyState">
          <div className="emptyTitle">No resources saved yet</div>
          <div className="emptyText">Add links to keep research organized (blogs, TikToks, YouTube, maps, etc.).</div>
        </div>
      </div>
    </div>
  )
}
