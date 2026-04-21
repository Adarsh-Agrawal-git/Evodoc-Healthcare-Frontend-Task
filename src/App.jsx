import { useState } from "react";
import PatientForm from "./PatientForm";
import AppointmentForm from "./AppointmentForm";
import AppointmentTable from "./AppointmentTable";
import DoctorDashboard from "./DoctorDashboard";

export default function App() {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [view, setView] = useState("nurse");

  const addPatient = (p) => {
    setPatients((prev) => [...prev, p]);
  };

  const addAppointment = (a) => {
    setAppointments((prev) => [...prev, a]);
  };

  // FIXED: supports edit also
  const updateStatus = (id, status, newDate, newTime) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              date: newDate || a.date,
              time: newTime || a.time,
            }
          : a
      )
    );
  };

  return (
    <div className="container">
      <h1>EvoDoc System</h1>

      <div className="navbar">
        <button className="btn-primary" onClick={() => setView("nurse")}>
          Nurse Portal
        </button>
        <button className="btn-primary" onClick={() => setView("doctor")}>
          Doctor Dashboard
        </button>
      </div>

      {view === "nurse" ? (
        <>
          <PatientForm addPatient={addPatient} />

          <AppointmentForm
            patients={patients}
            appointments={appointments}
            addAppointment={addAppointment}
          />

          <AppointmentTable
            appointments={appointments}
            patients={patients}
            updateStatus={updateStatus}
          />
        </>
      ) : (
        <DoctorDashboard
          appointments={appointments}
          patients={patients}
        />
      )}
    </div>
  );
}