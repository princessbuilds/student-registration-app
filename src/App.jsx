import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'




function App() {
  const [studentName, setStudentName] = useState('');
  const [course, setCourse] = useState('');
  const [students, setStudents] = useState([]);

  // Function to register a student
  const addStudent = (e) => {
    e.preventDefault();

    if (studentName.trim() === '' || course.trim() === '') {
      alert('Please fill in all fields');
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: studentName,
      course: course
    };

    setStudents([...students, newStudent]);

    setStudentName('');
    setCourse('');
  };

  // Function to delete a student
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => {
      return student.id !== id;
    });

    setStudents(updatedStudents);
  };

 
return (
  <div className="app-container">
    <div className="app-header">
      <h1>Student Registration</h1>
      <p>Manage your student records with ease.</p>
    </div>

    <div className="registration-card">
      <h2>Register a Student</h2>

      <form onSubmit={addStudent}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Course</label>
          <input
            type="text"
            placeholder="Enter course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>

        <button type="submit" className="register-btn">
          + Register Student
        </button>
      </form>
    </div>

    <div className="students-section">
      <h2>Registered Students</h2>

      <p className="student-count">
        Total Students: {students.length}
      </p>

      {students.length === 0 ? (
        <p className="empty-message">
          No students registered yet.
        </p>
      ) : (
        <div className="student-list">
          {students.map((student) => (
            <div className="student-card" key={student.id}>
              <div>
                <h3>{student.name}</h3>
                <p>{student.course}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

}

export default App;
