import { useState } from "react";

export default function DoctorDashboard({ appointments = [], patients = [] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [noteInput, setNoteInput] = useState("");

  const doctorName = "Dr. Sharma";

  const getPatient = (id) =>
    patients.find((p) => p.id == id);

  const today = new Date().toISOString().split("T")[0];

  // Risk logic
  const getRisk = (p) => {
    if (!p) return "Low";

    const text = (
      (p.conditions || "") +
      (p.symptoms || "") +
      (p.medications || "")
    ).toLowerCase();

    if (text.includes("heart") || text.includes("diabetes")) return "High";
    if (text.includes("fever") || text.includes("infection")) return "Medium";

    return "Low";
  };

  // Stats
  const todayAppointments = appointments.filter(
    (a) => a.date === today
  );

  const notifications = appointments.filter(
    (a) => a.status === "scheduled" && a.date === today
  );

  // Split upcoming & past
  const upcoming = appointments.filter((a) => a.date >= today);
  const past = appointments.filter((a) => a.date < today);

  // Filters
  const applyFilters = (list) =>
    list.filter((a) => {
      const name = getPatient(a.patientId)?.name || "";

      return (
        name.toLowerCase().includes(search.toLowerCase()) &&
        (statusFilter === "all" || a.status === statusFilter) &&
        (!dateFilter || a.date === dateFilter)
      );
    });

  const filteredUpcoming = applyFilters(upcoming);
  const filteredPast = applyFilters(past);

  return (
    <div className="container">
      <h1>Doctor Dashboard</h1>

      {/* PROFILE */}
      <div className="card">
        <h3>{doctorName}</h3>
        <p>Available Today</p>
      </div>

      {/* OVERVIEW */}
      <div className="card">
        <h3>Overview</h3>
        <p>Appointments Today: {todayAppointments.length}</p>
        <p>Total Appointments: {appointments.length}</p>

        {/* Timeline */}
        <h4>Today's Schedule</h4>
        {todayAppointments.length === 0 ? (
          <p>No appointments today</p>
        ) : (
          todayAppointments
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((a) => {
              const p = getPatient(a.patientId);
              return (
                <div key={a.id}>
                  {a.time} → {p?.name}
                </div>
              );
            })
        )}
      </div>

      {/* NOTIFICATIONS */}
      <div className="card">
        <h3>Notifications</h3>
        {notifications.length === 0 ? (
          <p>No alerts</p>
        ) : (
          notifications.map((a) => {
            const p = getPatient(a.patientId);
            return (
              <div key={a.id}>
                Upcoming: {p?.name} at {a.time}
              </div>
            );
          })
        )}
      </div>

      {/* FILTERS */}
      <div className="card">
        <h3>Filters</h3>

        <input
          placeholder="Search patient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>

      {/* UPCOMING */}
      <div className="card">
        <h3>Upcoming Appointments</h3>

        {filteredUpcoming.length === 0 ? (
          <p>No upcoming appointments</p>
        ) : (
          filteredUpcoming.map((a) => {
            const p = getPatient(a.patientId);

            return (
              <div
                key={a.id}
                className="card"
                style={{ marginTop: "10px", cursor: "pointer" }}
                onClick={() => setSelectedPatient(p)}
              >
                <strong>{p?.name}</strong>
                <div>{a.date} | {a.time}</div>
                <div>{a.type}</div>
                <span className={`status ${a.status}`}>
                  {a.status}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* PAST */}
      <div className="card">
        <h3>Past Appointments</h3>

        {filteredPast.length === 0 ? (
          <p>No past appointments</p>
        ) : (
          filteredPast.map((a) => {
            const p = getPatient(a.patientId);

            return (
              <div
                key={a.id}
                className="card"
                style={{ marginTop: "10px", cursor: "pointer" }}
                onClick={() => setSelectedPatient(p)}
              >
                <strong>{p?.name}</strong>
                <div>{a.date} | {a.time}</div>
                <div>{a.type}</div>
                <span className={`status ${a.status}`}>
                  {a.status}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* PATIENT DETAILS */}
      {selectedPatient && (
        <div className="card">
          <h3>Patient Details</h3>

          <p><strong>Name:</strong> {selectedPatient.name}</p>

          {/* Risk */}
          <p>
            <strong>Risk Level:</strong>{" "}
            <span className={`status ${getRisk(selectedPatient).toLowerCase()}`}>
              {getRisk(selectedPatient)}
            </span>
          </p>

          <p><strong>Age:</strong> {
            selectedPatient.dob
              ? new Date().getFullYear() - new Date(selectedPatient.dob).getFullYear()
              : "N/A"
          }</p>

          <p><strong>Gender:</strong> {selectedPatient.gender}</p>
          <p><strong>Contact:</strong> {selectedPatient.phone}</p>

          <hr />

          <h4>Medical Summary</h4>
          <p><strong>Blood:</strong> {selectedPatient.blood || "N/A"}</p>
          <p><strong>Allergies:</strong> {selectedPatient.allergies || "None"}</p>
          <p><strong>Conditions:</strong> {selectedPatient.conditions || "N/A"}</p>
          <p><strong>Medications:</strong> {selectedPatient.medications || "N/A"}</p>

          <hr />

          <h4>Past Visits</h4>
          {appointments
            .filter(a => a.patientId == selectedPatient.id)
            .map(a => (
              <div key={a.id}>
                {a.date} | {a.type} | {a.status}
              </div>
            ))}

          <hr />

          <h4>Clinical Notes</h4>

          {(selectedPatient.notes || []).length === 0 ? (
            <p>No notes</p>
          ) : (
            selectedPatient.notes.map((n, i) => (
              <div key={i}>• {n}</div>
            ))
          )}

          <textarea
            placeholder="Add note..."
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
          />

          <button
            className="btn-primary"
            onClick={() => {
              if (!noteInput) return;

              selectedPatient.notes = selectedPatient.notes || [];
              selectedPatient.notes.push(noteInput);

              setNoteInput("");
            }}
          >
            Add Note
          </button>

          <button
            className="btn-danger"
            onClick={() => setSelectedPatient(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}