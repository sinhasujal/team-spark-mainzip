# HR Dashboard - My-Task

## Overview
A modern HR management dashboard built with React, Redux, and Tailwind CSS. The dashboard provides an overview of employee information, availability, and recruitment metrics.

## Tech Stack
- React 18 with Vite
- Redux Toolkit for state management
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons
- Shadcn/ui components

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
│   │   └── KPIPanel.jsx
│   ├── pages/          # Page components
│   ├── redux/          # Redux store and slices
│   └── hooks/          # Custom React hooks
└── public/             # Static assets
```

## Features
- Dashboard with employee analytics
- Employee availability tracking
- Recruitment KPIs (Applications, Interviews, Hired)
- Upcoming interviews section
- Dark mode toggle
- RTL mode support

## Running the Project
The application runs on port 5000 using Vite dev server.
