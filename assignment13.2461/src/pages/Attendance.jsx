import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { markAttendance } from "../features/attendance/attendanceSlice";

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("All");
  const [section, setSection] = useState("All");
  const [attendance, setAttendance] = useState({});

  const filteredStudents = students.filter((student) => {
    return (
      (semester === "All" || student.semester === semester) &&
      (section === "All" || student.section === section)
    );
  });

  const handleStatusChange = (studentId, status) => {
    setAttendance((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  };

  const handleLoadExisting = () => {
    if (!subject) {
      alert("Please select a subject first.");
      return;
    }

    const existingAttendance = {};

    filteredStudents.forEach((student) => {
      const record = records.find(
        (item) =>
          item.studentId === student.id &&
          item.subject === subject &&
          item.date === date
      );

      if (record) {
        existingAttendance[student.id] = record.status;
      }
    });

    setAttendance(existingAttendance);
    alert("Existing attendance loaded.");
  };

  const handleSaveAttendance = () => {
    if (!subject) {
      alert("Please select a subject.");
      return;
    }

    if (filteredStudents.length === 0) {
      alert("No students available. Please add students first.");
      return;
    }

    filteredStudents.forEach((student) => {
      dispatch(
        markAttendance({
          id: `${student.id}-${subject}-${date}`,
          studentId: student.id,
          studentName: student.name,
          subject: subject,
          date: date,
          semester: student.semester,
          section: student.section,
          status: attendance[student.id] || "P",
        })
      );
    });

    alert("Attendance saved successfully!");
  };

  const presentCount = filteredStudents.filter(
    (student) => (attendance[student.id] || "P") === "P"
  ).length;

  const absentCount = filteredStudents.filter(
    (student) => attendance[student.id] === "A"
  ).length;

  const placementCount = filteredStudents.filter(
    (student) => attendance[student.id] === "PL"
  ).length;

  const engagementCount = filteredStudents.filter(
    (student) => attendance[student.id] === "E"
  ).length;

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <h1>Attendance Management</h1>

        <p className="subtitle">
          Mark and manage daily student attendance.
        </p>

        <div className="filter-container">
          <div>
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div>
            <label>Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="">Select Subject</option>
              <option value="React JS">React JS</option>
              <option value="Java">Java</option>
              <option value="Python">Python</option>
              <option value="Database Management">Database Management</option>
              <option value="Computer Networks">Computer Networks</option>
              <option value="Operating Systems">Operating Systems</option>
            </select>
          </div>

          <div>
            <label>Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="All">All Semesters</option>

              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={String(sem)}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Section</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="All">All Sections</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>

          <button
            className="primary-btn"
            onClick={handleLoadExisting}
          >
            Load Existing
          </button>
        </div>

        <div className="attendance-summary">
          <div className="stat-card">
            <h3>Total Students</h3>
            <h2>{filteredStudents.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Present</h3>
            <h2>{presentCount}</h2>
          </div>

          <div className="stat-card">
            <h3>Absent</h3>
            <h2>{absentCount}</h2>
          </div>

          <div className="stat-card">
            <h3>Placement</h3>
            <h2>{placementCount}</h2>
          </div>

          <div className="stat-card">
            <h3>Official Engagement</h3>
            <h2>{engagementCount}</h2>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Attendance Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.section}</td>

                    <td>
                      <select
                        value={attendance[student.id] || "P"}
                        onChange={(e) =>
                          handleStatusChange(
                            student.id,
                            e.target.value
                          )
                        }
                      >
                        <option value="P">Present</option>
                        <option value="A">Absent</option>
                        <option value="PL">Placement</option>
                        <option value="E">Official Engagement</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    No students found. Please add students first.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <button
          className="primary-btn"
          onClick={handleSaveAttendance}
          disabled={filteredStudents.length === 0}
        >
          Save Attendance
        </button>
      </main>
    </div>
  );
}

export default Attendance;