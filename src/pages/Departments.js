import React from "react";
import { Link } from "react-router-dom";

const Departments = () => {
  const departments = [
    { name: "Neurology", slug: "neurology" },
    { name: "Cardiology", slug: "cardiology" },
    { name: "Orthopedics", slug: "orthopedics" },
    { name: "Dermatology", slug: "dermatology" },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1>Departments</h1>
      <ul>
        {departments.map((d) => (
          <li key={d.slug}>
            <Link to={`/profile/${d.slug}`}>{d.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Departments;
