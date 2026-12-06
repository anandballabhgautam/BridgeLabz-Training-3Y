import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "add" | "edit" | "details"
  const [loading, setLoading] = useState(false);

  // READ - only runs when the Load Students button is clicked
  const handleLoad = async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      alert("Could not load students. Is JSON Server running on port 3001?");
    }
    setLoading(false);
  };

  // CREATE / UPDATE - runs on form submit
  const handleSave = async (formData) => {
    try {
      if (mode === "edit") {
        await updateStudent(selectedStudent.id, formData);
        alert("Student updated! Click 'Load Students' to refresh the list.");
      } else {
        await addStudent(formData);
        alert("Student added! Click 'Load Students' to refresh the list.");
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (err) {
      alert(err.message);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh the list.");
    } catch (err) {
      alert(err.message);
    }
  };

  const goToList = () => {
    setSelectedStudent(null);
    setMode("list");
  };

  return (
    <div className="container">
      <h1>Student Result App</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          loading={loading}
          onLoad={handleLoad}
          onAdd={() => {
            setSelectedStudent(null);
            setMode("add");
          }}
          onEdit={(s) => {
            setSelectedStudent(s);
            setMode("edit");
          }}
          onDelete={handleDelete}
          onView={(s) => {
            setSelectedStudent(s);
            setMode("details");
          }}
        />
      )}

      {(mode === "add" || mode === "edit") && (
        <StudentForm
          student={mode === "edit" ? selectedStudent : null}
          onSave={handleSave}
          onCancel={goToList}
        />
      )}

      {mode === "details" && (
        <StudentDetails student={selectedStudent} onBack={goToList} />
      )}
    </div>
  );
}

export default App;
