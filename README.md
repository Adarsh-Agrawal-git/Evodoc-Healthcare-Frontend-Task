# EvoDoc Frontend

A frontend application for managing patient intake, appointment scheduling, and doctor workflows in a clinical setting.

---

## Overview

This project simulates a healthcare system used by nurses, receptionists, and doctors. It focuses on usability, clarity, and real-world workflows rather than unnecessary complexity.

---

## Features

### Nurse / Receptionist Portal

**Patient Intake**

* Full name, DOB, gender, contact number
* Emergency contact
* Blood group
* Allergies, chronic conditions
* Current medications
* Symptoms
* Form validation with required fields

**Appointment Registration**

* Select existing patient
* Doctor selection
* Date & time slot selection
* Availability check (prevents double booking)
* Appointment type (Consultation / Follow-up)
* Notes field

**Appointments Table**

* View all appointments
* Search by patient name
* Filter by:

  * Doctor
  * Date
  * Status
* Actions:

  * Edit
  * Mark as completed
  * Cancel
* Status indicators (Scheduled, Completed, Cancelled)

---

### Doctor Dashboard

**Overview**

* Doctor profile
* Appointments today
* Total appointments
* Daily schedule timeline

**Notifications**

* Highlights upcoming appointments

**Appointments View**

* Separate upcoming and past appointments
* Search by patient name
* Filter by date and status
* Click to open patient details

**Patient Details**

* Basic info (name, age, gender, contact)
* Medical summary (blood group, allergies, conditions, medications)
* Past visit history
* Clinical notes (add new notes)

**Risk Indicator**

* Automatically classifies patients as:

  * Low
  * Medium
  * High
    Based on symptoms and medical data

---

## Tech Stack

* React (Vite)
* JavaScript
* CSS (custom styling)

---

## Running Locally

```bash
npm install
npm run dev
```

---

## Deployment

Deployed using Vercel.

---

## Design Decisions

* Kept state management simple (no backend)
* Focused on real-world usability instead of overengineering
* Structured UI into clear sections for faster workflows
* Implemented basic healthcare logic (risk indicator, availability checks)

---

## Limitations

* No backend (data resets on refresh)
* No authentication system
* No persistent storage

---

## Future Improvements

* Backend integration (Node / Firebase)
* Authentication (doctor / receptionist roles)
* Persistent database
* Better UI scaling for larger datasets

---
