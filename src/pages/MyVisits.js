import { useEffect, useState } from "react";
import axios from "axios";

function MyVisits() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/appointments").then((res) => {
      setAppointments(res.data);
    });
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>My Visits</h1>
      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <ul>
          {appointments.map((a) => (
            <li key={a.id}>
              <b>{a.doctor_name}</b> — {a.appointment_date} at {a.appointment_time}  
              <br />
              Reason: {a.appointment_reason}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyVisits;

