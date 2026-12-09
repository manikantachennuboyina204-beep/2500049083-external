
import './App.css';

function App() {
  const studentName = "Ch. Manikanta";
  const studentCourse = "Full Stack and Web Development";
  const facultyName = "Tagore Sir";

  return (
    <div className="container">
      <h1>Student Information System</h1>

      <div className="student">
        <h2>Student Details</h2>
        <p>Name: {studentName}</p>
        <p>Course: {studentCourse}</p>
        <p>Faculty: {facultyName}</p>
      </div>
    </div>
  );
}

export default App;
