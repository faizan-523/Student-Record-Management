function StatCard({ title, value, subtitle, icon }) {
  return (
    <div className="dashboard-card stat-card p-4 h-100">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <p className="text-muted small fw-semibold text-uppercase mb-1">{title}</p>
          <div className="stat-value mb-1">{value}</div>
          <span className="text-muted small">{subtitle}</span>
        </div>
        <div className="stat-icon-box">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
