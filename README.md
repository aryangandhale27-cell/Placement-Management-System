# Student Placement Management System

A full-stack Student Placement Management System built to help colleges and training institutes manage placement activities from one centralized portal. The system supports students, recruiters, trainers, and administrators with role-based dashboards, placement workflows, assessments, attendance, documents, notifications, reports, and analytics.

## Project Overview

The Student Placement Management System, also called SPMS, is designed to simplify campus placement operations. It provides a modern React frontend and a FastAPI backend connected to Supabase for database and storage services.

The platform helps institutions manage student profiles, recruiter companies, job postings, placement drives, applications, interview schedules, trainer feedback, attendance records, assessments, notifications, and reports.

## Problem Statement

Placement departments often manage student records, attendance, job applications, company data, interview schedules, and reports using separate tools or manual spreadsheets. This creates duplicate work, delayed updates, and poor visibility across students, trainers, recruiters, and administrators.

SPMS solves this by offering one role-based platform where placement-related activities can be tracked and managed efficiently.

## Objectives

- Centralize student and placement data
- Provide role-based access for Admin, Student, Trainer, and Recruiter
- Manage placement drives, jobs, applications, and interviews
- Track student performance through assessments and attendance
- Store documents and resumes securely
- Generate analytics and reports for placement decisions
- Improve transparency between students, recruiters, trainers, and admins

## User Roles

### Admin

- Manage students, trainers, recruiters, and companies
- Monitor placement statistics
- Create and manage placement drives
- View analytics dashboards
- Generate reports
- Send notifications

### Student

- Register and log in as a candidate
- View personalized dashboard
- Manage profile and academic information
- View eligible jobs and placement drives
- Apply for jobs
- Track applications and interviews
- Attempt assessments
- Upload documents and resumes
- Receive placement notifications

### Trainer

- View student records
- Mark attendance
- Manage assessments and question banks
- Review student performance
- Submit feedback reports
- Monitor academic progress

### Recruiter

- Register company information
- Post job openings
- View candidate applications
- Shortlist students
- Schedule interviews
- Update application status
- View selected candidates

## Features

### Authentication and Authorization

- User registration and login
- JWT-based authentication
- Password hashing
- Role-based access control
- Separate dashboards for each role

### Student Module

- Student profile management
- Academic details
- Skills and resume information
- Eligibility overview
- Application tracking
- Document uploads

### Recruiter Module

- Company profile management
- Job posting
- Candidate application review
- Interview scheduling
- Candidate selection workflow

### Trainer Module

- Attendance management
- Assessment management
- Student performance review
- Feedback recording
- Training progress tracking

### Admin Module

- User and company management
- Placement drive management
- Reports and analytics
- System-wide monitoring
- Notification management

### Placement Module

- Company registration
- Job listings
- Placement drives
- Student applications
- Application status updates
- Shortlisting and selection process

### Interview Module

- Interview scheduling
- Online and offline interview modes
- Interview rounds
- Feedback tracking
- Candidate interview status

### Assessment Module

- Assessment creation
- Question management
- Student assessment attempts
- Score tracking
- Performance analytics

### Attendance Module

- Attendance marking
- Attendance history
- Attendance percentage calculation
- Trainer monitoring

### Document Module

- Resume upload
- Certificate and marksheet management
- Document approval status
- Supabase storage support

### Notification Module

- Placement alerts
- Interview reminders
- Assessment notifications
- System notifications

### Reports and Analytics

- Student reports
- Placement statistics
- Attendance analytics
- Performance analytics
- Excel and PDF report generation

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React Icons
- Recharts
- Motion

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic
- JWT Authentication
- Passlib / Argon2
- Supabase Python Client

### Database and Storage

- Supabase PostgreSQL
- Supabase Storage

### Reporting

- Pandas
- OpenPyXL
- ReportLab

## Project Structure

```text
Placement_Management_System/
├── Backend/
│   ├── app/
│   │   ├── config/
│   │   ├── database/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
│   ├── requirements.txt
│   └── .env
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── README.md
└── .gitignore
```

## Prerequisites

Install the following before running the project:

- Node.js
- npm
- Python 3.11 or above
- pip
- Supabase account and project
- Git

## Backend Setup

Go to the backend folder:

```bash
cd Backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

For Windows:

```bash
venv\Scripts\activate
```

For macOS/Linux:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `Backend` folder:

```env
PROJECT_NAME=Student Placement Management System
ENVIRONMENT=development

SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_or_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
```

Run the backend server:

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Backend will run at:

```text
http://localhost:8000
```

Swagger API documentation:

```text
http://localhost:8000/docs
```

Health check:

```text
http://localhost:8000/health
```

## Frontend Setup

Go to the frontend folder:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `Frontend` folder if you want to override the backend URL:

```env
VITE_API_URL=http://localhost:8000
```

Run the frontend:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:3000
```

Build frontend for production:

```bash
npm run build
```

Run TypeScript check:

```bash
npm run lint
```

## Supabase Setup Notes

Create the required tables in Supabase for users, students, companies, jobs, applications, interviews, attendance, assessments, documents, notifications, and reports according to the backend services.

Make sure the backend service role key has access to the required public tables. If needed, run:

```sql
grant usage on schema public to service_role;

grant select, insert, update, delete on table public.users to service_role;
grant select, insert, update, delete on table public.students to service_role;
grant select, insert, update, delete on table public.companies to service_role;
grant select, insert, update, delete on table public.jobs to service_role;
grant select, insert, update, delete on table public.applications to service_role;
grant select, insert, update, delete on table public.interviews to service_role;
grant select, insert, update, delete on table public.attendance to service_role;
grant select, insert, update, delete on table public.assessments to service_role;
grant select, insert, update, delete on table public.questions to service_role;
grant select, insert, update, delete on table public.documents to service_role;
grant select, insert, update, delete on table public.notifications to service_role;
grant select, insert, update, delete on table public.placement_drives to service_role;

grant usage, select on all sequences in schema public to service_role;
```

Required student registration columns include:

```sql
alter table users add column if not exists full_name text;

alter table students add column if not exists user_id uuid;
alter table students add column if not exists full_name text;
alter table students add column if not exists phone text;
alter table students add column if not exists college text;
alter table students add column if not exists degree text;
alter table students add column if not exists branch text;
alter table students add column if not exists cgpa numeric default 0;
alter table students add column if not exists graduation_year integer default 0;
alter table students add column if not exists skills text[] default '{}';
alter table students add column if not exists usn text;
```

Required recruiter registration columns include:

```sql
alter table companies add column if not exists company_name text;
alter table companies add column if not exists website text;
alter table companies add column if not exists industry text;
```

## API Modules

The backend includes these main API router modules:

- Authentication
- Roles
- Students
- Documents
- Attendance
- Assessments
- Placement
- Interviews
- Notifications
- Analytics
- Reports

## Common Commands

Run backend:

```bash
cd Backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Run frontend:

```bash
cd Frontend
npm run dev
```

Frontend type check:

```bash
cd Frontend
npm run lint
```

Frontend production build:

```bash
cd Frontend
npm run build
```

Backend compile check:

```bash
python -m compileall Backend\app
```

## Security Notes

- Do not commit `.env` files.
- Keep `SUPABASE_SERVICE_ROLE_KEY` private.
- Use strong JWT `SECRET_KEY` values in production.
- Configure proper Supabase Row Level Security policies before deployment.
- Restrict CORS origins for production instead of using `*`.

## Future Enhancements

- Real-time notifications using Supabase subscriptions
- Advanced admin analytics
- Resume parsing
- Email-based interview reminders
- Exportable placement dashboards
- Deployment with Docker
- Production-ready role policies in Supabase

## Author

Developed by Aryan Gandhale.

## License

This project is created for academic and learning purposes.
