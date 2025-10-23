import React, { useEffect, useState } from "react";
import axios from "axios";

const DoctorPanel = () => {
  const doctorId = 1; 
  const [appointments, setAppointments] = useState([]);
  const [availability, setAvailability] = useState({
    available_date: "",
    start_time: "",
    end_time: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/doctors/${doctorId}/appointments`)
      .then(res => setAppointments(res.data));
  }, []);

  const updateStatus = (id, status) => {
    axios.put(`http://localhost:5000/api/doctors/appointments/${id}/status`, { status })
      .then(() => {
        setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      });
  };

  const addAvailability = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:5000/api/doctors/${doctorId}/availability`, availability)
      .then(() => {
        alert(" Availability added!");
        setAvailability({ available_date: "", start_time: "", end_time: "" });
      });
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">Doctor Dashboard</h2>

      <div className="card shadow-sm p-4 mb-5">
        <h5>Add Available Hours</h5>
        <form onSubmit={addAvailability} className="d-flex flex-wrap gap-3 mt-3">
          <input type="date" className="form-control" required
            value={availability.available_date}
            onChange={(e) => setAvailability({ ...availability, available_date: e.target.value })}
          />
          <input type="time" className="form-control" required
            value={availability.start_time}
            onChange={(e) => setAvailability({ ...availability, start_time: e.target.value })}
          />
          <input type="time" className="form-control" required
            value={availability.end_time}
            onChange={(e) => setAvailability({ ...availability, end_time: e.target.value })}
          />
          <button className="btn btn-success">Save</button>
        </form>
      </div>

      <div className="card shadow-sm p-4">
        <h5>Upcoming Appointments</h5>
        {appointments.length === 0 ? (
          <p className="text-muted">No appointments yet.</p>
        ) : (
          appointments.map(a => (
            <div key={a.id} className="border-bottom py-3">
              <p><b>Patient:</b> {a.patient_name}</p>
              <p><b>Date:</b> {new Date(a.appointment_date).toLocaleString()}</p>
              <p><b>Reason:</b> {a.reason}</p>
              <p><b>Status:</b> <span className="badge bg-secondary">{a.status}</span></p>
              <div className="d-flex gap-2 mt-2">
                <button onClick={() => updateStatus(a.id, "Confirmed")} className="btn btn-outline-primary btn-sm">Confirm</button>
                <button onClick={() => updateStatus(a.id, "Cancelled")} className="btn btn-outline-danger btn-sm">Cancel</button>
                <button onClick={() => updateStatus(a.id, "Completed")} className="btn btn-outline-success btn-sm">Complete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DoctorPanel;
