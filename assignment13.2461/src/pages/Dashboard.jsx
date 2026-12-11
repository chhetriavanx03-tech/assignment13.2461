import { useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const present = records.filter(
    (r) => r.status === "P"
  ).length;

  const absent = records.filter(
    (r) => r.status === "A"
  ).length;

  const placed = records.filter(
    (r) => r.status === "PL"
  ).length;

  const engagement = records.filter(
    (r) => r.status === "E"
  ).length;

  const total = records.length;

  const percentage =
    total > 0
      ? ((present / total) * 100).toFixed(1)
      : 0;

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <h1>Dashboard</h1>
        <p className="subtitle">
          Welcome to your attendance overview.
        </p>

        <div className="stats-grid">

          <div className="stat-card">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="stat-card">
            <h3>Present</h3>
            <h1>{present}</h1>
          </div>

          <div className="stat-card">
            <h3>Absent</h3>
            <h1>{absent}</h1>
          </div>

          <div className="stat-card">
            <h3>Internship Placed</h3>
            <h1>{placed}</h1>
          </div>

          <div className="stat-card">
            <h3>Official Engagement</h3>
            <h1>{engagement}</h1>
          </div>

          <div className="stat-card">
            <h3>Attendance Rate</h3>
            <h1>{percentage}%</h1>
          </div>

        </div>

        <div className="welcome-card">
          <h2>Attendance Management System</h2>
          <p>
            Manage student records, mark daily attendance,
            and generate detailed attendance reports.
          </p>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;