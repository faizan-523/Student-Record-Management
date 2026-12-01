function RecentStudents({ students, loading = false, onViewAll }) {
  return (
    <div className="dashboard-card overflow-hidden">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 p-4 border-bottom">
        <div>
          <h2 className="h6 fw-bold mb-1">Recent Students</h2>
          <p className="text-muted small mb-0">Latest enrolled student records</p>
        </div>
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={onViewAll}
        >
          View All Students
        </button>
      </div>

      {loading ? (
        <div className="text-center py-4 px-3">
          <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
          <span className="text-muted small">Loading recent students...</span>
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-4 px-3">
          <p className="text-muted small mb-0">No student records found yet.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover table-custom mb-0">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id || student.rollNumber}>
                  <td className="fw-semibold text-primary">{student.rollNumber}</td>
                  <td className="fw-medium">{student.studentName}</td>
                  <td className="text-muted">{student.email}</td>
                  <td>
                    <span className="badge-dept">{student.department}</span>
                  </td>
                  <td>Semester {student.semester}</td>
                  <td>{student.section}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RecentStudents;
