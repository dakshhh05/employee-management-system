# 🏢 Employee Management System

A clean, minimalist Employee Management System built with **React**, **Tailwind CSS**, and **Framer Motion**. This project serves as a foundational example of a frontend application, providing a straightforward, distraction-free dark-mode UI for admins to assign tasks and employees to track their progress. Data persistence is handled entirely on the client-side via `localStorage`.

## ✨ Features

- **Admin Dashboard**:
  - Assign new tasks to specific employees.
  - Set categories, dates, and detailed descriptions for tasks.
  - Monitor all employees' task statistics (New, Active, Completed, Failed) at a glance via an interactive data table.
- **Employee Dashboard**:
  - Real-time task metrics (New, Active, Completed, Failed).
  - Uniformly sized, horizontal-scrolling task cards with smooth hover animations.
  - Interactive task management: employees can Accept or Reject newly assigned tasks to transition them into Active or Failed states instantly.
- **Minimalist Aesthetics**: 
  - A clean, fundamental design focusing on a core, uncluttered user experience.
  - Subtle micro-animations and layout transitions powered by `framer-motion`.
  - Simple glassmorphism touches and a consistent, easy-on-the-eyes dark theme.
- **Data Persistence**: Uses browser `localStorage` to securely mock a backend system without requiring a database setup.

## 📚 Core Concepts & Topics Used

This project is an excellent showcase of foundational frontend development concepts:
- **React Hooks**: Extensive use of `useState` and `useEffect` for local state management and component lifecycle handling.
- **Context API (`useContext`)**: Global state management across the application to handle user sessions and task updates without prop-drilling.
- **Component-Based Architecture**: Separation of concerns using modular, reusable UI components (e.g., dashboards, headers, specialized task cards).
- **Client-Side Storage**: Utilizing the browser's `localStorage` API to simulate database interactions and securely persist data across page reloads.
- **Utility-First CSS**: Rapid, responsive styling and animations using Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (if applicable) or download the source code:
   ```bash
   git clone <repository-url>
   cd Emp-managment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local URL (usually `http://localhost:5173/`).

## 🔐 Default Login Credentials

Since this app uses `localStorage` for data, initial dummy data is populated automatically on the first load.

- **Admin Login**:
  - **Email**: `admin@example.com`
  - **Password**: `123`

- **Employee Login** (Example):
  - **Email**: `employee1@example.com`
  - **Password**: `123`
  - *(Note: employee emails go up to `employee5@example.com`)*

## 📂 Project Structure

```
src/
├── components/
│   ├── Auth/             # Login component
│   ├── Dashboard/        # Admin and Employee dashboard containers
│   ├── others/           # Shared sub-components (Header, CreateTask, AllTask, TaskNumber)
│   └── TaskLists/        # Employee task cards (AcceptTask, NewTask, CompleteTask, FailedTask)
├── context/
│   └── AuthContext.jsx   # Global Context Provider for authentication & task management
├── utils/
│   └── localStorage.jsx  # Helper functions to initialize and manage localStorage data
├── App.jsx               # Main application routing logic
├── main.jsx              # React mounting point
└── index.css             # Global styles, fonts, and dark mode initialization
```

## 📜 License
This project is open-source and free to use.
