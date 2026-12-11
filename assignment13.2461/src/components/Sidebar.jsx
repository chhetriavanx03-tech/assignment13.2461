import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>🎓 AttendEase</h2>

      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/students">Students</NavLink>
        <NavLink to="/attendance">Attendance</NavLink>
        <NavLink to="/reports">Reports</NavLink>
      </nav>

      <div className="sidebar-footer">
        Student Management System
      </div>
    </aside>
  );
}

export default Sidebar;
