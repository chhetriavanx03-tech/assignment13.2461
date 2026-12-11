function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h2>Student Attendance Management</h2>
        <p>Manage students and track attendance easily.</p>
      </div>

      <div className="admin-profile">
        <span>👤</span>
        <span>Admin</span>
      </div>
    </header>
  );
}

export default Navbar;