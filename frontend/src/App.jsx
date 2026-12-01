import { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AddStudent from './pages/AddStudent.jsx';
import ViewStudents from './pages/ViewStudents.jsx';
import EditStudent from './pages/EditStudent.jsx';
import { getStudents } from './services/studentService.js';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  'add-student': 'Add Student',
  'view-students': 'View Students',
  'edit-student': 'Edit Student',
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message || 'Unable to fetch student records from the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setActivePage('edit-student');
  };

  const handleUpdateStudent = async (updatedStudent) => {
    setSelectedStudent(updatedStudent);
    await fetchStudents();
  };

  return (
    <div className="admin-layout">
      <Sidebar
        activePage={activePage === 'edit-student' ? 'view-students' : activePage}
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
            <Dashboard
              students={students}
              loading={loading}
              error={error}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'add-student' && (
            <AddStudent onStudentAdded={fetchStudents} />
          )}

          {activePage === 'view-students' && (
            <ViewStudents
              students={students}
              loading={loading}
              error={error}
              onRefresh={fetchStudents}
              onEditStudent={handleEditStudent}
            />
          )}

          {activePage === 'edit-student' && (
            <EditStudent
              student={selectedStudent}
              onUpdate={handleUpdateStudent}
              onCancel={() => setActivePage('view-students')}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
