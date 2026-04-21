import { useState } from "react";

export default function AppointmentTable({
  appointments,
  patients,
  updateStatus,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [doctorFilter, setDoctorFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const getName = (id) =>
    patients.find((p) => p.id == id)?.name || "Unknown";

  // unique doctors
  const doctors = [...new Set(appointments.map((a) => a.doctor))];

  const handleCancel = (id) => {
    if (window.confirm("Cancel this appointment?")) {
      updateStatus(id, "cancelled");
    }
  };

  const handleEdit = (a) => {
    const newDate = prompt("Enter new date", a.date);
    const newTime = prompt("Enter new time", a.time);

    if (newDate && newTime) {
      updateStatus(a.id, a.status, newDate, newTime);
    }
  };

  const filtered = appointments.filter((a) => {
    const name = getName(a.patientId).toLowerCase();

    return (
      name.includes(search.toLowerCase()) &&
      (statusFilter === "all" || a.status === statusFilter) &&
      (!doctorFilter || a.doctor === doctorFilter) &&
      (!dateFilter || a.date === dateFilter)
    );
  });

  return (
    <div className="card">
      <h2>Appointments</h2>

      {/* Search */}
      <input
        placeholder="Search patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={doctorFilter}
          onChange={(e) => setDoctorFilter(e.target.value)}
        >
          <option value="">All Doctors</option>
          {doctors.map((d, i) => (
            <option key={i}>{d}</option>
          ))}
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Type</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No appointments found
              </td>
            </tr>
          ) : (
            filtered.map((a) => (
              <tr key={a.id}>
                <td>{getName(a.patientId)}</td>
                <td>{a.doctor}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.type}</td>

                <td>
                  <span className={`status ${a.status}`}>
                    {a.status}
                  </span>
                </td>

                <td>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      className="btn-primary"
                      onClick={() => handleEdit(a)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn-success"
                      disabled={a.status === "completed"}
                      onClick={() =>
                        updateStatus(a.id, "completed")
                      }
                    >
                      Complete
                    </button>

                    <button
                      className="btn-danger"
                      disabled={a.status === "cancelled"}
                      onClick={() => handleCancel(a.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}