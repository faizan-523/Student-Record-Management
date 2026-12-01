import { useEffect, useState } from 'react';
import { deleteStudent, getStudents, searchStudent } from '../services/studentService.js';

function ViewStudents({ students, loading, error, onRefresh, onEditStudent }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedStudents, setDisplayedStudents] = useState(students);
  const [isSearching, setIsSearching] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setDisplayedStudents(students);
    }
  }, [students, searchQuery]);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();

    if (!trimmed) {
      setDisplayedStudents(students);
      return;
    }

    try {
      setIsSearching(true);
      setStatusMessage(null);
      const results = await searchStudent(trimmed);
      setDisplayedStudents(results);
    } catch (err) {
      setStatusMessage({
        type: 'danger',
        text: err.message || 'Failed to search students.',
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleClearSearch = async () => {
    setSearchQuery('');
    setStatusMessage(null);
    try {
      setIsSearching(true);
      const allStudents = await getStudents();
      setDisplayedStudents(allStudents);
      if (onRefresh) {
        await onRefresh();
      }
    } catch (err) {
      setStatusMessage({
        type: 'danger',
        text: err.message || 'Failed to reload students.',
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${student.studentName}" (${student.rollNumber})?`
    );
    if (!confirmed) return;

    const id = student._id || student.id;
    try {
      setDeletingId(id);
      setStatusMessage(null);
      await deleteStudent(id);
      setStatusMessage({
        type: 'success',
        text: `Deleted "${student.studentName}" (${student.rollNumber}) successfully.`,
      });
      if (searchQuery.trim()) {
        const results = await searchStudent(searchQuery.trim());
        setDisplayedStudents(results);
      }
      if (onRefresh) {
        await onRefresh();
      }
    } catch (err) {
      setStatusMessage({
        type: 'danger',
        text: err.message || 'Failed to delete student.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const isBusy = loading || isSearching;

  return (
    <div className="container-fluid px-0">
      {error && (
        <div className="alert alert-danger mb-4" role="alert">
          {error}
        </div>
      )}

      {statusMessage && (
        <div
          className={`alert alert-${statusMessage.type} alert-dismissible fade show mb-4`}
          role="alert"
        >
          {statusMessage.text}
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => setStatusMessage(null)}
          />
        </div>
      )}

      <div className="dashboard-card overflow-hidden">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 p-4 border-bottom">
          <div>
            <h2 className="h5 fw-bold mb-1">All Students</h2>
            <p className="text-muted small mb-0">
              Showing {displayedStudents.length} student record{displayedStudents.length === 1 ? '' : 's'}
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="input-group"
            style={{ maxWidth: '380px' }}
          >
            <input
              type="search"
              className="form-control"
              placeholder="Search by name or roll number..."
              aria-label="Search students by name or roll number"
              value={searchQuery}
              onChange={(e) => {
                const value = e.target.value;
                setSearchQuery(value);
                if (!value.trim()) {
                  setDisplayedStudents(students);
                }
              }}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isBusy}
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
            {searchQuery && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleClearSearch}
                disabled={isBusy}
              >
                Clear
              </button>
            )}
          </form>
        </div>

        {isBusy ? (
          <div className="text-center py-5 px-3">
            <div className="spinner-border text-primary mb-2" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted small mb-0">Loading student records...</p>
          </div>
        ) : displayedStudents.length === 0 ? (
          <div className="text-center py-5 px-3">
            <p className="fw-semibold mb-1">No student records found</p>
            <p className="text-muted small mb-3">
              {searchQuery
                ? `No students match "${searchQuery}". Try a different name or roll number.`
                : 'There are currently no student records to display.'}
            </p>
            {searchQuery && (
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={handleClearSearch}
              >
                Reset Search
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover table-custom mb-0">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Contact Number</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedStudents.map((student) => {
                  const id = student._id || student.id;
                  return (
                    <tr key={id}>
                      <td className="fw-medium">{student.studentName}</td>
                      <td className="fw-semibold text-primary">{student.rollNumber}</td>
                      <td className="text-muted">{student.email}</td>
                      <td>
                        <span className="badge-dept">{student.department}</span>
                      </td>
                      <td>Semester {student.semester}</td>
                      <td>{student.section}</td>
                      <td>{student.contactNumber}</td>
                      <td className="text-end text-nowrap">
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm me-2"
                          onClick={() => onEditStudent(student)}
                          disabled={deletingId === id}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(student)}
                          disabled={deletingId === id}
                        >
                          {deletingId === id ? 'Deleting...' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewStudents;
