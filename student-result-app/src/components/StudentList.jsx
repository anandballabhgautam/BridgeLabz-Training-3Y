import { useState } from "react";

function StudentList({ students, loading, onLoad, onAdd, onEdit, onDelete, onView }) {
  const [search, setSearch] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="toolbar">
        <button onClick={onLoad}>{loading ? "Loading..." : "Load Students"}</button>
        <button className="primary" onClick={onAdd}>Add Student</button>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="empty">
          No students to show. Click "Load Students" to fetch data or "Add Student" to create one.
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.section}</td>
                <td>{s.marks}</td>
                <td>{s.grade}</td>
                <td className="actions">
                  <button onClick={() => onView(s)}>View</button>
                  <button onClick={() => onEdit(s)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
