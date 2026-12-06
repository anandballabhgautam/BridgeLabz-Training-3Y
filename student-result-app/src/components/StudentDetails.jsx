function StudentDetails({ student, onBack }) {
  return (
    <div className="details">
      <h2>Result details</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Section:</strong> {student.section}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
      <p><strong>Grade:</strong> {student.grade}</p>
      <button onClick={onBack}>Back to list</button>
    </div>
  );
}

export default StudentDetails;
