import db from "#db/client";

export async function createAppointment(patientId, doctorId, date, reason) {
  const sql = `
  INSERT INTO appointments
    (patient_id, doctor_id, date, reason)
  VALUES
    ($1, $2, $3, $4)
  RETURNING *
  `;
  const {
    rows: [appointment],
  } = await db.query(sql, [patientId, doctorId, date, reason]);
  return appointment;
}

export async function getAppointments() {
  // TODO
  const sql = `
    SELECT
      appointments.*,
      patients.name AS patient_name,
      doctors.name AS doctor_name
    FROM appointments
    JOIN patients ON patients.id = appointments.patient_id
    JOIN doctors ON doctors.id = appointments.doctor_id
    ORDER BY appointments.id;
  `;
  const { rows: appointments } = await db.query(sql);
  return appointments;
}

export async function getAppointmentsByPatientId(id) {
  const sql = `
  SELECT *
  FROM appointments
  WHERE patient_id = $1
  `;
  const { rows: appointments } = await db.query(sql, [id]);
  return appointments;
}

export async function getAppointmentsByDoctorId(id) {
  // TODO
  const sql = `
    SELECT *
    FROM appointments
    WHERE doctor_id = $1
    ORDER BY id;
  `;
  const { rows: appointments } = await db.query(sql, [id]);
  return appointments;
}
