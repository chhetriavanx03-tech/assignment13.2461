import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/students/studentSlice";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState("");

  const emptyForm = {
    id: "",
    name: "",
    department: "",
    semester: "",
    section: "",
    email: "",
  };

  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editing) {
      dispatch(updateStudent(form));
      alert("Student updated successfully!");
    } else {
      const exists = students.some(
        (student) =>
          student.id.toLowerCase() === form.id.trim().toLowerCase()
      );

      if (exists) {
        alert("Student ID already exists!");
        return;
      }

      dispatch(
        addStudent({
          ...form,
          id: form.id.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
        })
      );

      alert("Student added successfully!");
    }

    setForm(emptyForm);
    setShowForm(false);
    setEditing(false);
  };

  const handleEdit = (student) => {
    setForm({ ...student });
    setEditing(true);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      dispatch(deleteStudent(id));
    }
  };

  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.id.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-heading">
          <div>
            <h1>Student Management</h1>
            <p>Manage all student records here.</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setForm(emptyForm);
              setEditing(false);
              setShowForm(!showForm);
            }}
          >
            + Add Student
          </button>
        </div>

        {showForm && (
          <div className="student-form">
            <h2>{editing ? "Edit Student" : "Add New Student"}</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <input
                  type="text"
                  name="id"
                  placeholder="Student ID"
                  value={form.id}
                  onChange={handleChange}
                  disabled={editing}
                  required
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Student Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="CSE">CSE</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="BCA">BCA</option>
                </select>

                <select
                  name="semester"
                  value={form.semester}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Semester</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={String(sem)}>
                      Semester {sem}
                    </option>
                  ))}
                </select>

                <select
                  name="section"
                  value={form.section}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Section</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="primary-btn">
                {editing ? "Update Student" : "Save Student"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setForm(emptyForm);
                  setShowForm(false);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        )}

        <div className="filter-container">
          <input
            type="text"
            placeholder="Search by student ID or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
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
                <th>Email</th>
                <th>Actions</th>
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
                    <td>{student.email}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p>Total Students: {filteredStudents.length}</p>
      </main>
    </div>
  );
}

export default Students;