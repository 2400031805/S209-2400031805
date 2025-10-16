import React, { useState } from "react";
import "./AttendanceTracker.css";

function AttendanceTracker() {
  const students = ["Hima", "Rahul", "Priya", "Amit"];
  const [attendance, setAttendance] = useState(
    students.map(() => false)
  );

  const handleChange = (index) => {
    const updated = [...attendance];
    updated[index] = !updated[index];
    setAttendance(updated);
  };

  const markAllPresent = () => {
    setAttendance(students.map(() => true));
  };

  const resetAttendance = () => {
    setAttendance(students.map(() => false));
  };

  const presentCount = attendance.filter(Boolean).length;

  return (
    <div className="container">
      <h2>🎓 Attendance Tracker</h2>

      {students.map((student, index) => (
        <div
          key={index}
          className={`student-card ${attendance[index] ? "present" : ""}`}
        >
          <input
            type="checkbox"
            checked={attendance[index]}
            onChange={() => handleChange(index)}
          />
          {student}
        </div>
      ))}

      <h3>Total Present: {presentCount}</h3>

      <div>
        <button className="mark-all" onClick={markAllPresent}>
          Mark All Present
        </button>
        <button className="reset" onClick={resetAttendance}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default AttendanceTracker;
