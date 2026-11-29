function Navbar({ pageTitle, onToggleSidebar }) {
  return (
    <header className="top-navbar">
      <div className="d-flex align-items-center gap-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm d-lg-none"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div>
          <h1 className="h5 mb-0 fw-bold">{pageTitle}</h1>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2">
        <span className="badge rounded-pill text-bg-primary px-3 py-2">
          Admin
        </span>
      </div>
    </header>
  );
}

export default Navbar;
