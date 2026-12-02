-- ============================================
-- COLLEGE MANAGEMENT SYSTEM - DATABASE SETUP
-- Run this file in MySQL terminal:
-- mysql -u root -p < database.sql
-- ============================================

CREATE DATABASE IF NOT EXISTS college_mgmt;
USE college_mgmt;

-- USERS TABLE (for login)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'teacher', 'student') DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- STUDENTS TABLE
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(15),
  department VARCHAR(100),
  year INT,
  dob DATE,
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TEACHERS TABLE
CREATE TABLE IF NOT EXISTS teachers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  teacher_id VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(15),
  department VARCHAR(100),
  subject VARCHAR(100),
  qualification VARCHAR(100),
  joining_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ATTENDANCE TABLE
CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id VARCHAR(20) NOT NULL,
  student_name VARCHAR(100),
  date DATE NOT NULL,
  status ENUM('Present', 'Absent', 'Late') NOT NULL,
  subject VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- EXAMINATION MARKS TABLE
CREATE TABLE IF NOT EXISTS exam_marks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id VARCHAR(20) NOT NULL,
  student_name VARCHAR(100),
  subject VARCHAR(100) NOT NULL,
  exam_type VARCHAR(50),
  marks_obtained DECIMAL(5,2),
  total_marks DECIMAL(5,2),
  grade VARCHAR(5),
  exam_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- FEE PAYMENT TABLE
CREATE TABLE IF NOT EXISTS fee_payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id VARCHAR(20) NOT NULL,
  student_name VARCHAR(100),
  amount DECIMAL(10,2) NOT NULL,
  payment_date DATE NOT NULL,
  fee_type VARCHAR(100),
  payment_mode ENUM('Cash', 'Online', 'Cheque', 'DD') DEFAULT 'Cash',
  status ENUM('Paid', 'Pending', 'Partial') DEFAULT 'Paid',
  receipt_no VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- DEFAULT ADMIN USER
-- Username: admin | Password: admin123
-- ============================================
INSERT INTO users (username, password, role) VALUES
('admin', 'admin123', 'admin');

-- SAMPLE STUDENTS
INSERT INTO students (student_id, name, email, phone, department, year) VALUES
('STU001', 'Arjun Sharma', 'arjun@college.edu', '9876543210', 'Computer Science', 2),
('STU002', 'Priya Nair', 'priya@college.edu', '9876543211', 'Electronics', 3),
('STU003', 'Rohit Verma', 'rohit@college.edu', '9876543212', 'Mechanical', 1);

-- SAMPLE TEACHERS
INSERT INTO teachers (teacher_id, name, email, phone, department, subject, qualification) VALUES
('TCH001', 'Dr. Kavitha Rao', 'kavitha@college.edu', '9876540001', 'Computer Science', 'DBMS', 'Ph.D'),
('TCH002', 'Prof. Suresh Kumar', 'suresh@college.edu', '9876540002', 'Electronics', 'Circuits', 'M.Tech');

-- SAMPLE ATTENDANCE
INSERT INTO attendance (student_id, student_name, date, status, subject) VALUES
('STU001', 'Arjun Sharma', CURDATE(), 'Present', 'DBMS'),
('STU002', 'Priya Nair', CURDATE(), 'Absent', 'DBMS'),
('STU003', 'Rohit Verma', CURDATE(), 'Present', 'DBMS');

-- SAMPLE MARKS
INSERT INTO exam_marks (student_id, student_name, subject, exam_type, marks_obtained, total_marks, grade, exam_date) VALUES
('STU001', 'Arjun Sharma', 'DBMS', 'Mid Term', 85, 100, 'A', CURDATE()),
('STU002', 'Priya Nair', 'DBMS', 'Mid Term', 72, 100, 'B', CURDATE());

-- SAMPLE FEE PAYMENTS
INSERT INTO fee_payments (student_id, student_name, amount, payment_date, fee_type, payment_mode, status, receipt_no) VALUES
('STU001', 'Arjun Sharma', 45000, CURDATE(), 'Tuition Fee', 'Online', 'Paid', 'REC2024001'),
('STU002', 'Priya Nair', 45000, CURDATE(), 'Tuition Fee', 'Cash', 'Pending', 'REC2024002');

SELECT 'Database setup complete! college_mgmt database is ready.' AS Message;