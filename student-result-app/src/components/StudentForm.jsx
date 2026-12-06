import { useState } from "react";

function StudentForm({ student, onSave, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? student.marks : "");
  const [grade, setGrade] = useState(student ? student.grade : "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !section.trim() || marks === "" || !grade.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    const marksNum = Number(marks);
    if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      setError("Marks must be a number between 0 and 100.");
      return;
    }

    onSave({
      name: name.trim(),
      section: section.trim(),
      marks: marksNum,
      grade: grade.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>{student ? "Edit Student" : "Add Student"}</h2>

      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Section
        <input value={section} onChange={(e) => setSection(e.target.value)} />
      </label>
      <label>
        Marks
        <input type="number" value={marks} onChange={(e) => setMarks(e.target.value)} />
      </label>
      <label>
        Grade
        <input value={grade} onChange={(e) => setGrade(e.target.value)} />
      </label>

      {error && <p className="error">{error}</p>}

      <div className="toolbar">
        <button type="submit" className="primary">
          {student ? "Save changes" : "Add student"}
        </button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default StudentForm;
