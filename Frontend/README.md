# Student Placement Management System (SPMS)

A premium, highly responsive, multi-role campus placement platform built with **React 19**, **Vite 6**, **TypeScript**, and **Tailwind CSS v4**. Perfect for academic institutions, trainers, hiring recruiters, and graduating students to coordinate, track, and complete placement cycles smoothly.

---

## 🎨 Visual Identity & Theme
SPMS features a customized **High-Density Dark Theme** engineered for technical focus, reduced contrast strain, and high information-density workspace management:
- **Primary Canvas**: Ambient Deep Teal & Slate Carbon hues (`#091413` and `#0c1a17`).
- **Brand Saccents**: Brilliant Mint & Amber indicators with responsive text hierarchy.
- **Typography Pairing**: Clear display titles formatted in **Inter** matching structural data tables styled with clean **JetBrains Mono** metrics.

---

## 👥 Integrated Roles & Features

The system supports four dedicated user viewpoints that can be easily hot-swapped from the navigation panel for simulation purposes:

### 1. 🎓 Student Dashboard
- **Eligibility Checking**: Instantly view individual eligibility markings, backlog status, and current CGPA standings.
- **Job Pipeline Portal**: Search available openings, filter roles by criteria, and apply with a single touch.
- **Assessments Intake**: Take active computer science, cloud computing, and programming assessments scheduled by trainers.
- **Document Locker**: Upload and manage active resumes, credentials, transcripts, and verified completion certificates.

### 2. ⚡ Trainer Dashboard
- **Student Performance Monitor**: Follow average mock assessment scoring and trace student-by-student academic rankings.
- **Interactive Mock Assessment Manager**: Author test questions, establish timing limits, and roll out assessment modules to student pools.
- **Digital Attendance System**: Inspect daily class sessions and log student presence directly with instant local database updates.

### 3. 💼 Recruiter Dashboard
- **Job Indexing & Openings Builder**: Define job roles, describe base requirements, specify compensation (LPA packages), and define specific target branch gating logic.
- **Interactive Candidate Shortlisting**: Review candidate applicants, analyze matching scores, download profiles, and schedule follow-ups.
- **Technical Pipeline Coordination**: Schedule or change upcoming rounds and dispatch meeting URLs directly.

### 4. 👑 Admin Control Panel
- **Institutional Placement Metrics**: Explore interactive analytics, including year-over-year placement rates, top branch hires, and company drive engagement.
- **Academic Campaigns (Placement Drives)**: Initiate, update, or resolve live campus drives, register student lists, and publish outcomes.
- **Partner Relations**: Manage pending or approved profiles for visiting corporations.

---

## 🛠️ Technology Stack & Dependencies

- **Frontend Core**: [React 19](https://react.dev) & [TypeScript](https://www.typescriptlang.org) (Type-safe interfaces).
- **Build System**: [Vite 6](https://vitejs.dev) (Ultra-fast server booting and static assets bundling).
- **Styling Architecture**: [Tailwind CSS v4](https://tailwindcss.com) (Dense layouts, customized themes, and adaptive styling rules).
- **Interactive Analytics**: [Recharts](https://recharts.org) & [Lucide React](https://lucide.dev) (Vector icons and dynamic SVG data graphs).
- **Animation Layer**: [Motion](https://motion.dev) (Micro-interactions and modal entry transitions).
- **Data Engine**: Robust local-storage simulator providing state synchronization across all roles at runtime.

---

## 🚀 Commands & Development Workflow

Utilize the standard scripts configured inside `package.json` to manage development and production:

### 1. Start Local Development Server
Boot up the fast-rebuilding development server (binding to port `3000` on localhost):
```bash
npm run dev
```

### 2. Verify Program Correctness (Linting)
Run TypeScript compiler check to verify absolute type safety and catch errors:
```bash
npm run lint
```

### 3. Compile Production Assets
Bundle optimized static client-side resources ready to be deployed to highly scalable hosts:
```bash
npm run build
```

---

## 📂 Project Structure

```text
├── src/
│   ├── components/
│   │   ├── common/       # UI primitives: buttons, cards, selects, modals
│   │   └── dashboard/    # Shared navigation sidebar, header, and tables
│   ├── pages/
│   │   ├── admin/        # Admin analytics, campaigns, and list managers
│   │   ├── auth/         # Secure simulation credentials & login
│   │   ├── data/         # In-memory mock databases and local sync class
│   │   ├── recruiter/    # Recruiter candidate tracking and openings
│   │   ├── student/      # Student applications, resumes, and tests
│   │   └── trainer/      # Trainer assessments, attendance, and logs
│   ├── App.tsx           # Primary routing and portal coordinator
│   ├── index.css         # Tailwind directives and design theme variables
│   └── main.tsx          # React application bootstrapping entrypoint
├── package.json          # Dependency mappings & script specifications
└── metadata.json         # Platform capabilities configuration
```
