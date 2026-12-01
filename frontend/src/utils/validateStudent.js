export function validateStudent(values) {
  const errors = {};

  if (!values.studentName || !values.studentName.trim()) {
    errors.studentName = 'Student name is required';
  }
  if (!values.rollNumber || !values.rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required';
  }
  if (!values.email || !values.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }
  if (!values.department || !values.department.trim()) {
    errors.department = 'Department is required';
  }
  if (values.semester === undefined || values.semester === null || !values.semester.toString().trim()) {
    errors.semester = 'Semester is required';
  } else if (Number.isNaN(Number(values.semester)) || Number(values.semester) < 1 || Number(values.semester) > 12) {
    errors.semester = 'Semester must be between 1 and 12';
  }
  if (!values.section || !values.section.trim()) {
    errors.section = 'Section is required';
  }
  if (!values.contactNumber || !values.contactNumber.trim()) {
    errors.contactNumber = 'Contact number is required';
  }
  if (!values.address || !values.address.trim()) {
    errors.address = 'Address is required';
  }

  return errors;
}
