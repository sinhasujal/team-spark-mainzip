# HR Dashboard - My-Task

## Overview
A modern Nintendo-style HR management dashboard built with React, Redux, and Tailwind CSS. Features a purple-themed sidebar with navigation, employee charts, availability tracking, KPI metrics, and upcoming interviews section with enhanced visuals and full interactivity.

## Tech Stack
- React 18 with Vite
- Redux Toolkit for state management
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons
- Shadcn/ui components (Dialog, Card, Button, etc.)

## Project Structure
```
team-spark-main/
├── src/
│   ├── components/     # React components
│   │   ├── ui/         # Shadcn UI components
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── EmployeeChart.jsx
│   │   ├── AvailabilityTiles.jsx
│   │   ├── EmployeeDonutChart.jsx
│   │   ├── KPIPanel.jsx
│   │   └── RoleToggle.jsx
│   ├── pages/          # Page components
│   ├── redux/          # Redux store and slices
│   │   ├── store.js
│   │   └── slices/
│   │       ├── analyticsSlice.js
│   │       ├── kpiSlice.js
│   │       ├── membersSlice.js
│   │       ├── roleSlice.js
│   │       └── uiSlice.js
│   └── hooks/          # Custom React hooks
└── public/             # Static assets
```

## Features
- **Dashboard Overview**: Employee analytics with interactive area chart
- **Availability Tracking**: Attendance, Late Coming, Absent, Leave Apply with +/- controls
- **Employee Donut Chart**: Interactive visualization of male/female employees
- **Recruitment KPIs**: Applications, Interviews, Hired - clickable to increment
- **Upcoming Interviews**: List with delete functionality and add new interview dialog
- **Dark Mode Toggle**: Functional theme switching
- **RTL Mode Support**: Right-to-left layout toggle
- **Enhanced Visuals**: Glass morphism, animations, gradients, hover effects

## Redux State Management
- `analytics`: Employee data, availability stats, employee stats
- `kpi`: Recruitment metrics (applications, interviews, hired, shortlist)
- `members`: Team members and interviews data
- `role`: User role management
- `ui`: Dark mode, RTL mode, sidebar state

## Running the Project
The application runs on port 5000 using Vite dev server.

## Recent Updates (Nov 2025)
- Enhanced visual design with CSS animations and glass morphism effects
- Made all interactive elements functional with Redux
- Added modal dialog for adding new interviews
- Fixed styling to match Nintendo-style reference design
