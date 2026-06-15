import { useState } from "react";
import "./Patient.css";

function Patient({ patientName, department, initialToken }) {
  const [doctor, setDoctor] = useState("Dr. Kumar"); // String
  const [token, setToken] = useState(initialToken); // Number
  const [admitted, setAdmitted] = useState(false); // Boolean

  return (
    <div className="card">
      <h1>Hospital Dashboard</h1>

      <h3>Patient Name: {patientName}</h3>
      <h3>Department: {department}</h3>

      <p>Doctor: {doctor}</p>
      <button
        className="btn"
        onClick={() => setDoctor("Dr. Priya")}
      >
        Change Doctor
      </button>

      <p>Token Number: {token}</p>
      <button
        className="btn"
        onClick={() => setToken(token + 1)}
      >
        Next Token
      </button>

      <p>
        Admission Status:
        {admitted ? " Admitted" : " Not Admitted"}
      </p>

      <button
        className="btn"
        onClick={() => setAdmitted(!admitted)}
      >
        Toggle Status
      </button>
    </div>
  );
}

export default Patient;