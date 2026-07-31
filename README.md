# HealthTrack

![Dashboard Preview](screenshots/Dashboard.png)
![History](screenshots/History.png)
![AddRecord](screenshots/AddRecord.png)
![Profile](screenshots/Profile.png)
![Preview](screenshots/Preview.png)
![EditRecord](screenshots/Edit_Record.png)

HealthTrack is a modern, responsive, mobile-first patient health tracker prototype. It enables users to easily track their meals, health readings (like blood pressure, glucose, and weight), and exercise routines.

## Features
- **Mobile-First Dashboard**: Quick overview of today's health metrics and recent activities.
- **Categorized Data Entry**: Fast and categorized logging for food, health readings, and exercise.
- **History Tracking**: View, filter, and manage all your past health records.
- **Local Persistence**: All data is securely stored in your browser's `localStorage` so it persists across sessions.
- **Charts & Analytics**: Visual representation of weight, glucose, and water intake using Recharts.
- **Responsive UI**: Built with Tailwind CSS and Material UI for a polished, modern, and accessible user experience.

## Tech Stack
- **React.js** (Vite)
- **JavaScript**
- **Tailwind CSS** (for styling and layout)
- **Material UI** (for complex UI components and structure)
- **React Router** (for navigation)
- **Recharts** (for data visualization)
- **Lucide React** (for modern, scalable icons)

## Installation

1. Clone the repository or extract the project files.
2. Open a terminal in the project root directory.
3. Install dependencies:
   ```bash
   npm install
   ```

## How to Run

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173`).

## Folder Structure

```
src/
├── assets/          # Static assets (images, icons)
├── components/      # Reusable React components (Navbar, Cards, Forms, etc.)
├── data/            # Dummy initial data for the prototype
├── hooks/           # Custom React hooks (e.g., useHealthData)
├── pages/           # Main application pages (Dashboard, AddRecord, History, Profile)
├── utils/           # Utility functions (localStorage wrappers, formatting, etc.)
├── App.jsx          # Main application component and routing setup
└── main.jsx         # React application entry point
```

## AI Tool Used
- **Antigravity**: An advanced AI coding assistant used to rapidly bootstrap the project structure, generate reusable React components, and craft the responsive UI.

## UX Design Philosophy
The application was designed with a **mobile-first** approach to ensure healthcare data can be entered quickly, potentially using just one hand. Key considerations include:
- **Large touch targets** for easy interaction.
- **Categorized forms** to reduce cognitive load and improve usability.
- **Clean and accessible colors** (blue primary, green success) against a white background for maximum readability.
- **Smooth animations and transitions** to provide a premium feel without overwhelming the user.

## Future Improvements
- Integration with a backend REST or GraphQL API for cloud data storage.
- User authentication and multi-user support.
- PDF report generation for sharing with healthcare professionals.
- Integration with wearable devices (e.g., Apple Health, Google Fit).
