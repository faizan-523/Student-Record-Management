import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  'add-student': 'Add Student',
  'view-students': 'View Students',
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <Navbar
          pageTitle={PAGE_TITLES[activePage]}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />

        <main className="content-area">
          {activePage === 'dashboard' && (
            <Dashboard onNavigate={setActivePage} />
          )}

          {activePage === 'add-student' && (
            <div className="dashboard-card p-4">
              <h2 className="h6 fw-bold mb-2">Add Student</h2>
              <p className="text-muted mb-0">
                Student registration form will be implemented here in the next step.
              </p>
            </div>
          )}

          {activePage === 'view-students' && (
            <div className="dashboard-card p-4">
              <h2 className="h6 fw-bold mb-2">View Students</h2>
              <p className="text-muted mb-0">
                Full student directory with search, edit, and delete actions will be implemented here in the next step.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
