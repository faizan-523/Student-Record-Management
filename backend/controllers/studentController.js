import mongoose from 'mongoose';
import Student from '../models/Student.js';

// 1. Create a new student
export const addStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body || {});
    return res.status(201).json(student);
  } catch (error) {
    return next(error);
  }
};

// 2. Retrieve all students
export const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
};

// 3. Retrieve a single student by ID
export const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid student ID format' });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
};

// 4. Update student information
export const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid student ID format' });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: 'Update data is required' });
    }

    const student = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
};

// 5. Delete a student
export const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid student ID format' });
    }

    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    return next(error);
  }
};

// 6. Search students by studentName or rollNumber
export const searchStudent = async (req, res, next) => {
  try {
    const searchTerm = (
      req.query.name ||
      req.query.rollNumber ||
      req.query.q ||
      req.query.query ||
      req.query.keyword ||
      ''
    ).trim();

    if (!searchTerm) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escapedTerm, 'i');
    const students = await Student.find({
      $or: [{ studentName: regex }, { rollNumber: regex }],
    }).sort({ createdAt: -1 });

    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
};
