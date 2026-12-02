PROJECT: EXAM MANAGEMENT PLATFORM

STACK

Backend:
- Node.js
- Express.js
- MySQL
- JWT Authentication

Frontend:
- Angular 22 Standalone
- SCSS

====================================================

DATABASE TABLES

users
filieres
modules
teacher_modules
filiere_modules
evaluations
questions
options
evaluation_filieres
attempts
answers
results

====================================================

ROLES

ADMIN
TEACHER
STUDENT

====================================================

BACKEND STATUS

✅ Authentication

POST /api/auth/login

POST /api/auth/register-admin

JWT working

Role middleware working

verifyToken working

authorize middleware working



✅ Users

GET /api/users

POST /api/users

PUT /api/users/:id

DELETE /api/users/:id

Note:
Delete fails if user has related records
because of MySQL foreign keys.



✅ Filières

GET

POST

PUT

DELETE



✅ Modules

GET

POST

PUT

DELETE



✅ Teacher Modules

GET

POST

DELETE



✅ Auto Correction

Done

✅ Results

Done

✅ Statistics

Done

====================================================

FRONTEND STATUS

Pages:

login

admin-dashboard

users

filieres

modules

teacher-dashboard

student-dashboard

teacher-modules

====================================================

USERS PAGE

✅ List Users

✅ Add User

✅ Edit User

✅ Update User

⚠ Delete User blocked when student
has attempts (MySQL FK)



Current logic:

Add User form

First Name

Last Name

Email

Password

Role

Edit fills form automatically

Update works

====================================================

FILIERES PAGE

✅ List Filières

✅ Add Filière

✅ Edit Filière

✅ Update Filière

⚠ Delete blocked when linked records exist

====================================================

MODULES PAGE

✅ List Modules

✅ Add Module

✅ Edit Module

✅ Update Module

⚠ Delete blocked when linked records exist

====================================================

CURRENT PROBLEM FOUND

MySQL Error 1451

Cannot delete or update a parent row

Example:

Users
 ↓
Attempts

Cannot delete student because attempts exist.

Need later:

ON DELETE CASCADE

or custom delete workflow.

====================================================

ANGULAR PROBLEMS ALREADY SOLVED

✅ ngModel issues

✅ FormsModule imports

✅ Dashboard rendering issues

✅ Refresh problems

✅ Data loading problems

✅ Service API calls

✅ JWT token sending

====================================================

PROJECT ARCHITECTURE IDEA

ADMIN

Dashboard

Users

Filières

Modules

Teacher Assignment

Evaluations

Statistics



TEACHER

Evaluations

Questions

Options

Statistics



STUDENT

Available Exams

Take Exam

Results

====================================================

NEXT PRIORITY

NOT CRUD.

FIRST:

Create professional Admin Dashboard.

Required:

Sidebar

Navbar

Dashboard Cards

Statistics section

Responsive Layout



Cards:

Users Count

Students Count

Teachers Count

Modules Count

Filières Count



After Dashboard:

1. Users UI redesign

2. Filières UI redesign

3. Modules UI redesign

4. Teacher Assignment

5. Teacher Dashboard

6. Student Dashboard

====================================================

IMPORTANT

Do not create new functionality before
building a proper dashboard layout.

Current goal:

Professional Admin Dashboard
with Sidebar + Navbar + Statistics Cards.