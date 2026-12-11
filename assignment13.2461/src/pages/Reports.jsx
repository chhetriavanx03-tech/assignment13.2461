import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  setSearch,
  setSubject,
  setSemester,
  setDateRange,
} from "../features/filters/filterSlice";

function Reports() {
  const dispatch = useDispatch();

  const records = useSelector((state) => state.attendance.records);
  const students = useSelector((state) => state.students.students);
  const filters = useSelector((state) => state.filters);

  const report = useMemo(() => {
    return records.filter((record) => {
      const searchMatch =
        !filters.search ||
        record.studentName.toLowerCase().includes(filters.search.toLowerCase()) ||
        record.studentId.toLowerCase().includes(filters.search.toLowerCase());

      const subjectMatch =
        filters.subject === "All" || record.subject === filters.subject;

      const semesterMatch =
        filters.semester === "All" || record.semester === filters.semester;

      const startMatch =
        !filters.startDate || record.date >= filters.startDate;

      const endMatch =
        !filters.endDate || record.date <= filters.endDate;

      return searchMatch && subjectMatch && semesterMatch && startMatch && endMatch;
    });
  }, [records, filters]);

  const present = report.filter((r) => r.status === "P").length;
  const absent = report.filter((r) => r.status === "A").length;
  const placed = report.filter((r) => r.status === "PL").length;
  const engagement = report.filter((r) => r.status === "E").length;

  const percentage =
    report.length > 0
      ? ((present / report.length) * 100).toFixed(1)
      : 0;

  const studentReports = students.map((student) => {
    const studentRecords = report.filter(
      (record) => record.studentId === student.id
    );

    const total = studentRecords.length;
    const studentPresent = studentRecords.filter(
      (r) => r.status === "P"
    ).length;

    return {
      ...student,
      total,
      present: studentPresent,
      absent: studentRecords.filter((r) => r.status === "A").length,
      percentage:
        total > 0
          ? ((studentPresent / total) * 100).toFixed(1)
          : 0,
    };
  });

  const lowAttendance = studentReports.filter(
    (student) =>
      student.total > 0 &&
      Number(student.percentage) < filters.threshold
  );

  const exportCSV = () => {
    if (report.length === 0) {
      alert("No records available to export!");
      return;
    }

    const headers = [
      "Student ID",
      "Student Name",
      "Subject",
      "Semester",
      "Section",
      "Date",
      "Status",
    ];

    const rows = report.map((r) => [
      r.studentId,
      r.studentName,
      r.subject,
      r.semester,
      r.section,
      r.date,
      r.status,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-heading">
          <div>
            <h1>Attendance Reports</h1>
            <p>View attendance statistics and student performance.</p>
          </div>

          <button className="primary-btn" onClick={exportCSV}>
            Export CSV
          </button>
        </div>

        <div className="filter-container">
          <input
            type="text"
            placeholder="Search student..."
            value={filters.search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />

          <select
            value={filters.subject}
            onChange={(e) => dispatch(setSubject(e.target.value))}
          >
            <option value="All">All Subjects</option>
            {["HTML", "CSS", "JavaScript", "React", "Python", "Database"].map(
              (subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              )
            )}
          </select>

          <select
            value={filters.semester}
            onChange={(e) => dispatch(setSemester(e.target.value))}
          >
            <option value="All">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={String(sem)}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>

        <div className="attendance-filters">
          <div>
            <label>Start Date</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) =>
                dispatch(setDateRange({
                  startDate: e.target.value,
                  endDate: filters.endDate,
                }))
              }
            />
          </div>

          <div>
            <label>End Date</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) =>
                dispatch(setDateRange({
                  startDate: filters.startDate,
                  endDate: e.target.value,
                }))
              }
            />
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Records</h3>
            <h1>{report.length}</h1>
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
            <h3>Internship</h3>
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

        <div className="table-container">
          <h2>Student Attendance Summary</h2>

          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Total</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody>
              {studentReports.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.total}</td>
                  <td>{student.present}</td>
                  <td>{student.absent}</td>
                  <td>{student.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="welcome-card">
          <h2>Low Attendance Alert (Below {filters.threshold}%)</h2>

          {lowAttendance.length > 0 ? (
            lowAttendance.map((student) => (
              <p key={student.id}>
                {student.name} — {student.percentage}%
              </p>
            ))
          ) : (
            <p>No students below the attendance threshold.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Reports;