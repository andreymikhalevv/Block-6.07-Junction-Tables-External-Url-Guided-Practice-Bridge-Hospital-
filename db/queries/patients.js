import db from "#db/client";

export async function createPatient(name) {
  const sql = `
  INSERT INTO patients
    (name)
  VALUES
    ($1)
  RETURNING *
  `;
  const {
    rows: [patient],
  } = await db.query(sql, [name]);
  return patient;
}

export async function getPatients() {
  const sql = `
  SELECT *
  FROM patients
  `;
  const { rows: patients } = await db.query(sql);
  return patients;
}

export async function getPatientById(id) {
  const sql = `
  SELECT *
  FROM patients
  WHERE id = $1
  `;
  const {
    rows: [patient],
  } = await db.query(sql, [id]);
  return patient;
}

export async function getPatientsByDoctorId(id) {
  // TODO
  const sql = `
    SELECT DISTINCT patients.*
    FROM patients
    JOIN appointments ON appointments.patient_id = patients.id
    WHERE appointments.doctor_id = $1
    ORDER BY patients.id;
  `;
  const { rows: patients } = await db.query(sql, [id]);
  return patients;
}
