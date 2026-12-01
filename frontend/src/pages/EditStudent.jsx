import { useEffect, useState } from 'react';
import { getStudentById, updateStudent } from '../services/studentService.js';
import { validateStudent } from '../utils/validateStudent.js';

const DEPARTMENTS = [
  'Computer Science',
  'Software Engineering',
  'Information Technology',
  'Data Science',
  'Electrical Engineering',
];

function mapStudentToForm(student) {
  return {
    studentName: student?.studentName || '',
    rollNumber: student?.rollNumber || '',
    email: student?.email || '',
    department: student?.department || '',
    semester: student?.semester ?? '',
    section: student?.section || '',
    contactNumber: student?.contactNumber || '',
    address: student?.address || '',
  };
}

function EditStudent({ student, onUpdate, onCancel }) {
  const studentId = student?._id || student?.id;

  const [formData, setFormData] = useState(() => mapStudentToForm(student));
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const [isLoadingStudent, setIsLoadingStudent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!studentId) return;

    let isCancelled = false;

    const loadStudent = async () => {
      try {
        setIsLoadingStudent(true);
        setStatusMessage(null);
        const latestStudent = await getStudentById(studentId);
        if (!isCancelled) {
          setFormData(mapStudentToForm(latestStudent));
          setErrors({});
        }
      } catch (error) {
        if (!isCancelled) {
          setStatusMessage({
            type: 'danger',
            text: error.message || 'Failed to load student details.',
          });
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingStudent(false);
        }
      }
    };

    loadStudent();

    return () => {
      isCancelled = true;
    };
  }, [studentId]);

  if (!studentId) {
    return (
      <div className="dashboard-card p-4 text-center">
        <p className="fw-semibold mb-2">No student selected for editing.</p>
        <button type="button" className="btn btn-primary btn-sm" onClick={onCancel}>
          Back to View Students
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateStudent(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'danger',
        text: 'Please fix the highlighted fields before updating.',
      });
      return;
    }

    const payload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      department: formData.department.trim(),
      semester: Number(formData.semester),
      section: formData.section.trim(),
      contactNumber: formData.contactNumber.trim(),
      address: formData.address.trim(),
    };

    try {
      setIsSubmitting(true);
      setStatusMessage(null);
      const updated = await updateStudent(studentId, payload);
      setErrors({});
      setStatusMessage({
        type: 'success',
        text: `Student "${updated.studentName}" (${updated.rollNumber}) updated successfully!`,
      });
      if (onUpdate) {
        await onUpdate(updated);
      }
    } catch (error) {
      const message = error.message || 'Failed to update student.';
      if (message.toLowerCase().includes('roll number')) {
        setErrors((prev) => ({ ...prev, rollNumber: message }));
      }
      setStatusMessage({
        type: 'danger',
        text: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="dashboard-card p-4 p-md-5">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4 pb-3 border-bottom">
              <div>
                <h2 className="h5 fw-bold mb-1">Edit Student</h2>
                <p className="text-muted small mb-0">
                  Update the student details below. All fields are required.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Back to Students
              </button>
            </div>

            {statusMessage && (
              <div
                className={`alert alert-${statusMessage.type} alert-dismissible fade show`}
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

            {isLoadingStudent ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary mb-2" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted small mb-0">Loading student details...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="editStudentName" className="form-label fw-semibold small">
                      Student Name <span className="text-danger">*</span>
                    </label>
                    <input
                      id="editStudentName"
                      name="studentName"
                      type="text"
                      className={`form-control ${errors.studentName ? 'is-invalid' : ''}`}
                      placeholder="e.g. Ali Raza"
                      value={formData.studentName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.studentName && (
                      <div className="invalid-feedback">{errors.studentName}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="editRollNumber" className="form-label fw-semibold small">
                      Roll Number <span className="text-danger">*</span>
                    </label>
                    <input
                      id="editRollNumber"
                      name="rollNumber"
                      type="text"
                      className={`form-control ${errors.rollNumber ? 'is-invalid' : ''}`}
                      placeholder="e.g. CS-2026-001"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.rollNumber && (
                      <div className="invalid-feedback">{errors.rollNumber}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="editEmail" className="form-label fw-semibold small">
                      Email <span className="text-danger">*</span>
                    </label>
                    <input
                      id="editEmail"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="e.g. ali.raza@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="editDepartment" className="form-label fw-semibold small">
                      Department <span className="text-danger">*</span>
                    </label>
                    <select
                      id="editDepartment"
                      name="department"
                      className={`form-select ${errors.department ? 'is-invalid' : ''}`}
                      value={formData.department}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="">Select department</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    {errors.department && (
                      <div className="invalid-feedback">{errors.department}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label htmlFor="editSemester" className="form-label fw-semibold small">
                      Semester <span className="text-danger">*</span>
                    </label>
                    <input
                      id="editSemester"
                      name="semester"
                      type="number"
                      min="1"
                      max="12"
                      className={`form-control ${errors.semester ? 'is-invalid' : ''}`}
                      placeholder="e.g. 4"
                      value={formData.semester}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.semester && (
                      <div className="invalid-feedback">{errors.semester}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label htmlFor="editSection" className="form-label fw-semibold small">
                      Section <span className="text-danger">*</span>
                    </label>
                    <input
                      id="editSection"
                      name="section"
                      type="text"
                      className={`form-control ${errors.section ? 'is-invalid' : ''}`}
                      placeholder="e.g. A"
                      value={formData.section}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.section && (
                      <div className="invalid-feedback">{errors.section}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label htmlFor="editContactNumber" className="form-label fw-semibold small">
                      Contact Number <span className="text-danger">*</span>
                    </label>
                    <input
                      id="editContactNumber"
                      name="contactNumber"
                      type="tel"
                      className={`form-control ${errors.contactNumber ? 'is-invalid' : ''}`}
                      placeholder="e.g. 03001234567"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.contactNumber && (
                      <div className="invalid-feedback">{errors.contactNumber}</div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="editAddress" className="form-label fw-semibold small">
                      Address <span className="text-danger">*</span>
                    </label>
                    <textarea
                      id="editAddress"
                      name="address"
                      rows="3"
                      className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      placeholder="Enter full residential address"
                      value={formData.address}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.address && (
                      <div className="invalid-feedback">{errors.address}</div>
                    )}
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-2 mt-4 pt-3 border-top">
                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Updating...' : 'Update'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={onCancel}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditStudent;
