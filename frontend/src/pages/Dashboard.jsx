import StatCard from '../components/StatCard.jsx';
import RecentStudents from '../components/RecentStudents.jsx';

const TEMP_STUDENTS = [
  {
    rollNumber: 'CS-2026-001',
    studentName: 'Ali Raza',
    email: 'ali.raza@example.com',
    department: 'Computer Science',
    semester: 4,
    section: 'A',
  },
  {
    rollNumber: 'SE-2026-014',
    studentName: 'Ayesha Khan',
    email: 'ayesha.khan@example.com',
    department: 'Software Engineering',
    semester: 2,
    section: 'B',
  },
  {
    rollNumber: 'IT-2026-022',
    studentName: 'Hamza Tariq',
    email: 'hamza.tariq@example.com',
    department: 'Information Tech',
    semester: 6,
    section: 'A',
  },
  {
    rollNumber: 'DS-2026-009',
    studentName: 'Fatima Noor',
    email: 'fatima.noor@example.com',
    department: 'Data Science',
    semester: 4,
    section: 'C',
  },
  {
    rollNumber: 'CS-2026-031',
    studentName: 'Usman Ahmed',
    email: 'usman.ahmed@example.com',
    department: 'Computer Science',
    semester: 8,
    section: 'A',
  },
];

function Dashboard({ onNavigate }) {
  const stats = [
    {
      title: 'Total Students',
      value: '148',
      subtitle: 'Enrolled across all programs',
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: 'Departments',
      value: '4',
      subtitle: 'CS, SE, IT, Data Science',
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9v.01" />
          <path d="M9 12v.01" />
          <path d="M9 15v.01" />
        </svg>
      ),
    },
    {
      title: 'Active Semesters',
      value: '8',
      subtitle: 'Spring & Fall sessions',
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
  ];

  return (
    <div className="container-fluid px-0">
      <div className="row g-4 mb-4">
        {stats.map((stat) => (
          <div key={stat.title} className="col-12 col-md-6 col-xl-4">
            <StatCard
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          </div>
        ))}
      </div>

      <RecentStudents
        students={TEMP_STUDENTS}
        onViewAll={() => onNavigate('view-students')}
      />
    </div>
  );
}

export default Dashboard;
