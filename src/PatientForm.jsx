import { useState } from "react";

export default function PatientForm({ addPatient }) {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    phone: "",
    emergencyContact: "",
    blood: "",
    allergies: "",
    conditions: "",
    medications: "",
    symptoms: "",
  });

  const bloodGroups = [
    "A+","A-","B+","B-","AB+","AB-","O+","O-"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.name || !form.phone || !form.dob || !form.gender) {
      alert("Please fill required fields");
      return;
    }

    if (form.phone.length < 10) {
      alert("Enter valid phone number");
      return;
    }

    addPatient({ ...form, id: Date.now(), notes: [] });

    alert("Patient saved successfully");

    setForm({
      name: "",
      dob: "",
      gender: "",
      phone: "",
      emergencyContact: "",
      blood: "",
      allergies: "",
      conditions: "",
      medications: "",
      symptoms: "",
    });
  };

  return (
    <div className="card">
      <h2>Patient Intake</h2>

      <form onSubmit={handleSubmit}>

        <h4>Basic Information</h4>

        <label>Full Name</label>
        <input
          placeholder="Enter full name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <label>Date of Birth</label>
        <input
          type="date"
          value={form.dob}
          onChange={(e)=>setForm({...form,dob:e.target.value})}
        />

        <label>Gender</label>
        <select
          value={form.gender}
          onChange={(e)=>setForm({...form,gender:e.target.value})}
        >
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label>Contact Number</label>
        <input
          placeholder="Enter phone number"
          value={form.phone}
          onChange={(e)=>setForm({...form,phone:e.target.value})}
        />

        <label>Emergency Contact</label>
        <input
          placeholder="Emergency contact number"
          value={form.emergencyContact}
          onChange={(e)=>setForm({...form,emergencyContact:e.target.value})}
        />

        <h4>Medical Information</h4>

        <label>Blood Group</label>
        <select
          value={form.blood}
          onChange={(e)=>setForm({...form,blood:e.target.value})}
        >
          <option value="">Select</option>
          {bloodGroups.map((bg,i)=><option key={i}>{bg}</option>)}
        </select>

        <label>Allergies</label>
        <input
          placeholder="e.g. dust, pollen"
          value={form.allergies}
          onChange={(e)=>setForm({...form,allergies:e.target.value})}
        />

        <label>Chronic Conditions</label>
        <input
          placeholder="e.g. diabetes, asthma"
          value={form.conditions}
          onChange={(e)=>setForm({...form,conditions:e.target.value})}
        />

        <label>Current Medications</label>
        <input
          placeholder="e.g. paracetamol"
          value={form.medications}
          onChange={(e)=>setForm({...form,medications:e.target.value})}
        />

        <label>Symptoms</label>
        <textarea
          placeholder="Describe symptoms"
          value={form.symptoms}
          onChange={(e)=>setForm({...form,symptoms:e.target.value})}
        />

        <button className="btn-primary">Save Patient</button>
      </form>
    </div>
  );
}