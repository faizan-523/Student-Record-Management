import { useState } from 'react';
import { addStudent } from '../services/studentService.js';
import { validateStudent } from '../utils/validateStudent.js';

const INITIAL_FORM_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  semester: '',
  section: '',
  contactNumber: '',
  address: '',
};

const DEPARTMENTS = [
  'Computer Science',
  'Software Engineering',
  'Information Technology',
  'Data Science',
  'Electrical Engineering',
];

function AddStudent({ onStudentAdded }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
        text: 'Please fix the highlighted fields before submitting.',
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
      const created = await addStudent(payload);
      setErrors({});
      setFormData(INITIAL_FORM_STATE);
      setStatusMessage({
        type: 'success',
        text: `Student "${created.studentName}" (${created.rollNumber}) added successfully!`,
      });
      if (onStudentAdded) {
        await onStudentAdded();
      }
    } catch (error) {
      const message = error.message || 'Failed to add student.';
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

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setStatusMessage(null);
  };

  return (
    <div className="container-fluid px-0">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="dashboard-card p-4 p-md-5">
            <div className="mb-4 pb-3 border-bottom">
              <h2 className="h5 fw-bold mb-1">Add New Student</h2>
              <p className="text-muted small mb-0">
                Fill in the student details below. All fields are required.
              </p>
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

            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="studentName" className="form-label fw-semibold small">
                    Student Name <span className="text-danger">*</span>
                  </label>
                  <input
                    id="studentName"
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
                  <label htmlFor="rollNumber" className="form-label fw-semibold small">
                    Roll Number <span className="text-danger">*</span>
                  </label>
                  <input
                    id="rollNumber"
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
                  <label htmlFor="email" className="form-label fw-semibold small">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    id="email"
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
                  <label htmlFor="department" className="form-label fw-semibold small">
                    Department <span className="text-danger">*</span>
                  </label>
                  <select
                    id="department"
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
                  <label htmlFor="semester" className="form-label fw-semibold small">
                    Semester <span className="text-danger">*</span>
                  </label>
                  <input
                    id="semester"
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
                  <label htmlFor="section" className="form-label fw-semibold small">
                    Section <span className="text-danger">*</span>
                  </label>
                  <input
                    id="section"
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
                  <label htmlFor="contactNumber" className="form-label fw-semibold small">
                    Contact Number <span className="text-danger">*</span>
                  </label>
                  <input
                    id="contactNumber"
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
                  <label htmlFor="address" className="form-label fw-semibold small">
                    Address <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="address"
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
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4"
                  onClick={handleReset}
                  disabled={isSubmitting}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddStudent;
