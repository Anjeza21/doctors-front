import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from './api';
const Appointments = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    phone: "",
    gender: "",
    reason: "",
    doctor_name: "",
    appointmentDate: "",
    appointmentTime: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const res= await API.post('/auth/appointment',formData);
      console.log(res);
      alert(res.data?.msg || "Sukses");
      

    }
    catch(err){
      console.error(err);
      alert(err.response?.data?.msg|| "Something went wrong");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", padding: "20px" }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{ maxWidth: "900px", width: "100%" }}
      >
        <h2 className="text-center mb-4 fw-bold">Book Your Appointment</h2>

        <form onSubmit={handleSubmit}>
          {/* --- Name & Surname --- */}
          <div className="row mb-3">
            {["name", "surname"].map((field) => (
              <div key={field} className="col-md-6">
                <input
                  type="text"
                  name={field}
                  className="form-control rounded-pill"
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
          </div>

          {/* --- Email & Phone --- */}
          <div className="row mb-3">
            <div className="col-md-6">
              <input
                type="email"
                name="email"
                className="form-control rounded-pill"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="tel"
                name="phone"
                className="form-control rounded-pill"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* --- Gender --- */}
          <div
            className="col-md-6 mb-4"
            style={{
              border: "1px solid #ccc",
              borderRadius: "30px",
              padding: "10px 20px",
              margin: "auto",
            }}
          >
            <label className="fw-bold mb-2 d-block">Gender:</label>
            <div className="d-flex gap-3">
              {["Male", "Female"].map((g) => (
                <div key={g} className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    id={`gender-${g}`}
                    value={g}
                    checked={formData.gender === g}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor={`gender-${g}`}>
                    {g}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* --- Date & Time --- */}
          <div className="row mb-3">
            {[
              { id: "appointmentDate", label: "Date", type: "date" },
              { id: "appointmentTime", label: "Time", type: "time" },
            ].map(({ id, label, type }) => (
              <div key={id} className="col-md-6">
                <div
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "50px",
                    padding: "10px 20px",
                  }}
                >
                  <label
                    htmlFor={id}
                    className="form-label fw-bold mb-1 d-block"
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    id={id}
                    name={id}
                    className="form-control border-0 p-0"
                    style={{
                      borderRadius: "50px",
                      boxShadow: "none",
                      outline: "none",
                    }}
                    value={formData[id]}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            ))}
          </div>

          {/* --- Doctor Name --- */}
          <div className="mb-3">
            <input
              type="text"
              name="doctor_name"
              className="form-control rounded-pill"
              placeholder="Doctor Name"
              value={formData.doctor_name}
              onChange={handleChange}
            />
          </div>

          {/* --- Reason --- */}
          <div className="mb-3">
            <input
              type="text"
              name="reason"
              className="form-control rounded-pill"
              placeholder="Reason for Appointment"
              value={formData.reason}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 rounded-pill fw-bold py-2"
          >
            Submit
          </button>
           
        </form>
      </div>
    </div>
  );
};

export default Appointments;
