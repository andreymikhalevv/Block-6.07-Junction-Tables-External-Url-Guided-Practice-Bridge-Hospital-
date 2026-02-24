import express from "express";
const app = express();
export default app;

import morgan from "morgan";

import appointmentsRouter from "#api/appointments";
import doctorsRouter from "#api/doctors";
import patientsRouter from "#api/patients";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Morgan is logging middleware!
app.use(morgan("dev"));

app.use("/appointments", appointmentsRouter);
app.use("/patients", patientsRouter);
app.use("/doctors", doctorsRouter);

// Handles PostgreSQL errors
app.use((err, req, res, next) => {
  // Foreign key violation
  if (err.code === "23503") {
    return res.status(400).send(err.detail);
  }

  // Not-null violation
  if (err.code === "23502") {
    return res.status(400).send(`${err.column} is required`);
  }

  // Invalid input syntax (e.g. "a" instead of a number)
  if (err.code === "22P02") {
    return res.status(400).send("Invalid input syntax");
  }

  // Invalid date format
  if (err.code === "22007") {
    return res.status(400).send("Invalid date format");
  }

  // Unique constraint (if needed)
  if (err.code === "23505") {
    return res.status(400).send("Duplicate entry");
  }
  if (err.code === "22008") {
    return res.status(400).send("Date out of range");
  }

  // TO DO
  next(err);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
