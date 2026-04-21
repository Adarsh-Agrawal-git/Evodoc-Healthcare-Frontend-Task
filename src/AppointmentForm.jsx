import { useState } from "react";

export default function AppointmentForm({
  patients = [],
  appointments = [],
  addAppointment,
}) {
  const [data, setData] = useState({
    patientId: "",
    doctor: "",
    date: "",
    time: "",
    type: "",
    notes: "",
  });

  // NEW: patient search
  const [patientSearch, setPatientSearch] = useState("");

  const doctors = [
    "Dr. Sharma (Cardiologist)",
    "Dr. Mehta (Dermatologist)",
    "Dr. Iyer (General Physician)",
  ];

  const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00"];

  const selectedPatient = patients.find(
    (p) => p.id == data.patientId
  );

  // NEW: filtered patients
  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const isSlotBooked = (slot) => {
    return appointments.find(
      (a) =>
        a.doctor === data.doctor &&
        a.date === data.date &&
        a.time === slot &&
        a.status !== "cancelled"
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !data.patientId ||
      !data.doctor ||
      !data.date ||
      !data.time ||
      !data.type
    ) {
      alert("Fill all required fields");
      return;
    }

    if (isSlotBooked(data.time)) {
      alert("Time slot already booked");
      return;
    }

    addAppointment({
      ...data,
      id: Date.now(),
      status: "scheduled",
    });

    alert("Appointment booked successfully");

    setData({
      patientId: "",
      doctor: "",
      date: "",
      time: "",
      type: "",
      notes: "",
    });

    setPatientSearch(""); // reset search
  };

  return (
    <div className="card">
      <h2>Appointment Registration</h2>

      <form onSubmit={handleSubmit}>

        {/* NEW: Patient Search */}
        <input
          placeholder="Search patient..."
          value={patientSearch}
          onChange={(e) => setPatientSearch(e.target.value)}
        />

        {/* Patient Select */}
        <select
          value={data.patientId || ""}
          onChange={(e) =>
            setData({ ...data, patientId: e.target.value })
          }
        >
          <option value="">Select Patient</option>
          {filteredPatients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Patient Info */}
        {selectedPatient && (
          <p style={{ fontSize: "14px", color: "#555" }}>
            Phone: {selectedPatient.phone}
          </p>
        )}

        {/* Doctor */}
        <select
          value={data.doctor || ""}
          onChange={(e) =>
            setData({ ...data, doctor: e.target.value })
          }
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc, i) => (
            <option key={i} value={doc}>
              {doc}
            </option>
          ))}
        </select>

        {/* Date */}
        <input
          type="date"
          value={data.date}
          onChange={(e) =>
            setData({ ...data, date: e.target.value })
          }
        />

        {/* Time with better availability indicator */}
        <select
          value={data.time}
          onChange={(e) =>
            setData({ ...data, time: e.target.value })
          }
        >
          <option value="">Select Time</option>

          {timeSlots.map((slot, i) => {
            const booked = isSlotBooked(slot);
            return (
              <option
                key={i}
                value={slot}
                disabled={booked}
              >
                {slot} {booked ? "❌ Booked" : "✅ Available"}
              </option>
            );
          })}
        </select>

        {/* Type */}
        <select
          value={data.type}
          onChange={(e) =>
            setData({ ...data, type: e.target.value })
          }
        >
          <option value="">Appointment Type</option>
          <option>Consultation</option>
          <option>Follow-up</option>
        </select>

        {/* Notes */}
        <textarea
          placeholder="Notes"
          value={data.notes}
          onChange={(e) =>
            setData({ ...data, notes: e.target.value })
          }
        />

        <button className="btn-primary">Confirm Booking</button>
      </form>
    </div>
  );
}