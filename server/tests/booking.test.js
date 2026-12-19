
import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import Booking from "../models/Booking.js";

test("Booking should be created with valid data", async () => {
  const booking = new Booking({
    student: new mongoose.Types.ObjectId(),
    room: new mongoose.Types.ObjectId(),
    remarks: "Please allocate this room"
  });

  await booking.validate();

  assert.equal(booking.status, "PENDING");
  assert.equal(booking.remarks, "Please allocate this room");
});

test("Booking should reject missing required references", async () => {
  const booking = new Booking({});

  await assert.rejects(
    booking.validate(),
    (error) => error.name === "ValidationError"
  );
});

test("Booking should reject an invalid status", async () => {
  const booking = new Booking({
    student: new mongoose.Types.ObjectId(),
    room: new mongoose.Types.ObjectId(),
    status: "CONFIRMED"
  });

  await assert.rejects(booking.validate());
});

test("Booking should reject remarks longer than 500 characters", async () => {
  const booking = new Booking({
    student: new mongoose.Types.ObjectId(),
    room: new mongoose.Types.ObjectId(),
    remarks: "A".repeat(501)
  });

  await assert.rejects(booking.validate());
});

test("Booking should accept valid booking statuses", async () => {
  for (const status of ["PENDING", "APPROVED", "REJECTED", "CANCELLED"]) {
    const booking = new Booking({
      student: new mongoose.Types.ObjectId(),
      room: new mongoose.Types.ObjectId(),
      status
    });

    await booking.validate();
    assert.equal(booking.status, status);
  }
});
