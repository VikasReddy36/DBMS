// ============================================
// COLLEGE MANAGEMENT SYSTEM - SERVER
// Run: node server.js
// ============================================

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// ============================================
// MIDDLEWARE
// ============================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// ============================================
// DATABASE CONNECTION
// ============================================

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'vidya@24',
    database: 'college_mgmt'
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log('❌ MySQL Connection Failed');
        console.log(err.message);
    } else {
        console.log('✅ MySQL Connected Successfully');
    }
});

// ============================================
// TEST ROUTE
// ============================================

app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'Server is working properly'
    });
});

// ============================================
// LOGIN ROUTE
// ============================================

app.post('/api/login', (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({
            success: false,
            message: 'Please enter username and password'
        });
    }

    const sql = `
        SELECT * FROM users
        WHERE username = ? AND password = ?
    `;

    db.query(sql, [username, password], (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (results.length > 0) {

            res.json({
                success: true,
                message: 'Login successful',
                user: results[0]
            });

        } else {

            res.json({
                success: false,
                message: 'Invalid username or password'
            });

        }

    });

});

// ============================================
// STUDENTS ROUTES
// ============================================

// Get Students
app.get('/api/students', (req, res) => {

    const sql = 'SELECT * FROM students ORDER BY id DESC';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results);

    });

});

// Add Student
app.post('/api/students', (req, res) => {

    const {
        student_id,
        name,
        email,
        phone,
        department,
        year,
        dob,
        address
    } = req.body;

    const sql = `
        INSERT INTO students
        (student_id, name, email, phone, department, year, dob, address)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
        [
            student_id,
            name,
            email,
            phone,
            department,
            year,
            dob,
            address
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: 'Student added successfully'
            });

        });

});

// Delete Student 
app.delete('/api/students/:id', (req, res) => {

    const id = req.params.id;

    console.log("Received ID:", id);

    db.query(
        'DELETE FROM students WHERE id = ?',
        [id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            console.log("Affected Rows:", result.affectedRows);

            res.json({
                success: true,
                affectedRows: result.affectedRows
            });
        }
    );
});


app.get('/api/teachers', (req, res) => {

    const sql = 'SELECT * FROM teachers';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results);

    });

});


// Add Teacher
app.post('/api/teachers', (req, res) => {

    console.log(req.body);

    const {
        teacher_id,
        name,
        email,
        phone,
        department,
        subject,
        qualification,
        joining_date
    } = req.body;

    const sql = `
        INSERT INTO teachers
        (teacher_id, name, email, phone, department, subject, qualification, joining_date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            teacher_id,
            name,
            email,
            phone,
            department,
            subject,
            qualification,
            joining_date
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: 'Teacher added successfully'
            });

        }
    );

});


// Delete Teacher
app.delete('/api/teachers/:id', (req, res) => {

    const id = req.params.id;

    db.query(
        'DELETE FROM teachers WHERE id = ?',
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: 'Teacher deleted successfully'
            });

        }
    );

});

app.get('/api/attendance', (req, res) => {

    const sql = 'SELECT * FROM attendance ORDER BY id DESC';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results);

    });

});

app.post('/api/attendance', (req, res) => {

    const {
        student_id,
        student_name,
        date,
        status,
        subject
    } = req.body;

    const sql = `
        INSERT INTO attendance
        (student_id, student_name, \`date\`, status, subject)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            student_id,
            student_name,
            date,
            status,
            subject
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: 'Attendance added successfully'
            });

        }
    );

});

app.delete('/api/attendance/:id', (req, res) => {

    const id = req.params.id;

    console.log("Received ID:", id);

    db.query(
        'DELETE FROM attendance WHERE id = ?',
        [id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            console.log("Affected Rows:", result.affectedRows);

            res.json({
                success: true,
                message: 'Attendance deleted successfully',
                affectedRows: result.affectedRows
            });

        }
    );

});

app.get('/api/exam-marks', (req, res) => {

    const sql = 'SELECT * FROM exam_marks ORDER BY id DESC';

    db.query(sql, (err, results) => {

        if (err) {
            console.log("GET ERROR:", err);
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        // ✅ simple format (best for frontend)
        res.json(results);

    });

});

app.post('/api/exam-marks', (req, res) => {

    console.log("REQUEST BODY:", req.body);

    const {
        student_id,
        student_name,
        subject,
        exam_type,
        grade,
        exam_date,
        marks_obtained,
        total_marks
    } = req.body;

    // Convert safely
    const marks = marks_obtained === "" || marks_obtained === undefined
        ? null
        : Number(marks_obtained);

    const total = total_marks === "" || total_marks === undefined
        ? null
        : Number(total_marks);

    // REQUIRED FIELDS CHECK
    if (!student_id || !subject) {
        return res.status(400).json({
            success: false,
            error: "student_id and subject are required"
        });
    }

    const sql = `
        INSERT INTO exam_marks
        (student_id, student_name, subject, exam_type, marks_obtained, total_marks, grade, exam_date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
        [
            student_id,
            student_name || null,
            subject,
            exam_type || null,
            marks,
            total,
            grade || null,
            exam_date || null
        ],
        (err, result) => {

            if (err) {
                console.log("MYSQL ERROR:", err.sqlMessage || err);
                return res.status(500).json({
                    success: false,
                    error: err.sqlMessage || err.message
                });
            }

            res.json({
                success: true,
                message: "Exam marks added successfully",
                insertedId: result.insertId
            });

        }
    );
});

app.delete('/api/exam-marks/:id', (req, res) => {

    const id = req.params.id;

    db.query(
        'DELETE FROM exam_marks WHERE id = ?',
        [id],
        (err, result) => {

            if (err) {
                console.log("DELETE ERROR:", err);
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Record not found"
                });
            }

            res.json({
                success: true,
                message: "Exam marks deleted successfully"
            });

        }
    );

});


app.get('/api/fees', (req, res) => {

    db.query('SELECT * FROM fee_payments ORDER BY id DESC', (err, results) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results);

    });

});

app.post('/api/fees', (req, res) => {

    const {
        student_id,
        student_name,
        amount,
        fee_type,
        payment_mode,
        payment_date,
        receipt_no,
        status
    } = req.body;

    const sql = `
        INSERT INTO fee_payments
        (student_id, student_name, amount, fee_type, payment_mode, payment_date, receipt_no, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
        [student_id, student_name, amount, fee_type, payment_mode, payment_date, receipt_no, status],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: "Fee added successfully"
            });
        }
    );
});

// ============================================
// DASHBOARD STATS
// ============================================

app.get('/api/stats', (req, res) => {

    const sql = `
        SELECT
            (SELECT COUNT(*) FROM students) AS students,
            (SELECT COUNT(*) FROM teachers) AS teachers,
            (SELECT COUNT(*) FROM attendance WHERE status = 'Present') AS present_today,
            (SELECT COALESCE(SUM(amount),0) FROM fee_payments) AS fee_collected
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results[0]);

    });

});


// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {

    console.log('');
    console.log('====================================');
    console.log('🎓 COLLEGE MANAGEMENT SYSTEM');
    console.log('====================================');
    console.log(`🌐 Server Running On:`);
    console.log(`http://localhost:${PORT}`);
    console.log('====================================');
    console.log('🔐 Login Details');
    console.log('Username: admin');
    console.log('Password: admin123');
    console.log('====================================');

});
