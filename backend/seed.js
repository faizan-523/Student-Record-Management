import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Student from './models/Student.js';

const sampleStudents = [
  {
    studentName: 'Ali Raza',
    rollNumber: 'CS-2026-001',
    email: 'ali.raza@university.edu.pk',
    department: 'Computer Science',
    semester: 4,
    section: 'A',
    contactNumber: '0300-1234567',
    address: 'House 12, Block B, Gulberg III, Lahore',
  },
  {
    studentName: 'Ayesha Khan',
    rollNumber: 'SE-2026-014',
    email: 'ayesha.khan@university.edu.pk',
    department: 'Software Engineering',
    semester: 2,
    section: 'B',
    contactNumber: '0301-7654321',
    address: 'Street 5, Sector F-10/3, Islamabad',
  },
  {
    studentName: 'Hamza Tariq',
    rollNumber: 'IT-2026-022',
    email: 'hamza.tariq@university.edu.pk',
    department: 'Information Technology',
    semester: 6,
    section: 'A',
    contactNumber: '0321-9876543',
    address: 'Plot 44, Clifton Block 4, Karachi',
  },
  {
    studentName: 'Fatima Noor',
    rollNumber: 'DS-2026-009',
    email: 'fatima.noor@university.edu.pk',
    department: 'Data Science',
    semester: 4,
    section: 'C',
    contactNumber: '0333-4567890',
    address: 'House 8, Model Town, Multan',
  },
  {
    studentName: 'Usman Ahmed',
    rollNumber: 'CS-2026-031',
    email: 'usman.ahmed@university.edu.pk',
    department: 'Computer Science',
    semester: 8,
    section: 'A',
    contactNumber: '0345-1122334',
    address: 'Lane 3, University Road, Peshawar',
  },
  {
    studentName: 'Zainab Malik',
    rollNumber: 'SE-2026-027',
    email: 'zainab.malik@university.edu.pk',
    department: 'Software Engineering',
    semester: 5,
    section: 'A',
    contactNumber: '0302-3344556',
    address: 'House 19, Satellite Town, Rawalpindi',
  },
  {
    studentName: 'Bilal Hassan',
    rollNumber: 'EE-2026-005',
    email: 'bilal.hassan@university.edu.pk',
    department: 'Electrical Engineering',
    semester: 3,
    section: 'B',
    contactNumber: '0312-9988776',
    address: 'Street 14, Peoples Colony, Faisalabad',
  },
  {
    studentName: 'Hira Siddiqui',
    rollNumber: 'DS-2026-018',
    email: 'hira.siddiqui@university.edu.pk',
    department: 'Data Science',
    semester: 1,
    section: 'A',
    contactNumber: '0331-5566778',
    address: 'Flat 7, Gulshan-e-Iqbal Block 13, Karachi',
  },
  {
    studentName: 'Omar Farooq',
    rollNumber: 'IT-2026-041',
    email: 'omar.farooq@university.edu.pk',
    department: 'Information Technology',
    semester: 7,
    section: 'C',
    contactNumber: '0304-7788990',
    address: 'House 25, DHA Phase 2, Lahore',
  },
  {
    studentName: 'Sana Javed',
    rollNumber: 'EE-2026-019',
    email: 'sana.javed@university.edu.pk',
    department: 'Electrical Engineering',
    semester: 6,
    section: 'A',
    contactNumber: '0315-2233445',
    address: 'House 3, Cantt View Colony, Sialkot',
  },
  {
    studentName: 'Saad Mahmood',
    rollNumber: 'CS-2026-052',
    email: 'saad.mahmood@university.edu.pk',
    department: 'Computer Science',
    semester: 2,
    section: 'C',
    contactNumber: '0322-6677889',
    address: 'Street 9, Bahria Town Phase 4, Islamabad',
  },
  {
    studentName: 'Mariam Iqbal',
    rollNumber: 'SE-2026-063',
    email: 'mariam.iqbal@university.edu.pk',
    department: 'Software Engineering',
    semester: 8,
    section: 'B',
    contactNumber: '0334-8899001',
    address: 'House 16, Latifabad Unit 7, Hyderabad',
  },
];

const seedStudents = async () => {
  try {
    await connectDB();

    const rollNumbers = sampleStudents.map((student) => student.rollNumber);
    const existingStudents = await Student.find(
      { rollNumber: { $in: rollNumbers } },
      'rollNumber'
    );
    const existingRollNumbers = new Set(existingStudents.map((s) => s.rollNumber));

    const studentsToInsert = sampleStudents.filter(
      (student) => !existingRollNumbers.has(student.rollNumber)
    );

    if (studentsToInsert.length === 0) {
      console.log('No new students to insert. All sample roll numbers already exist.');
    } else {
      const inserted = await Student.insertMany(studentsToInsert);
      console.log(
        `Seeded ${inserted.length} student record(s). Skipped ${
          sampleStudents.length - inserted.length
        } existing record(s).`
      );
    }
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedStudents();
