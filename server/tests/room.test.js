
import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import Room from "../models/Room.js";

test("Room should be created with valid data", async () => {
  const room = new Room({
    roomNumber: "a101",
    block: "A",
    floor: 1,
    roomType: "DOUBLE",
    capacity: 2,
    occupied: 1,
    facilities: ["WiFi", "Fan"],
    price: 5000
  });

  await room.validate();

  assert.equal(room.roomNumber, "A101");
  assert.equal(room.status, "AVAILABLE");
});

test("Room should reject missing required fields", async () => {
  const room = new Room({});

  await assert.rejects(
    room.validate(),
    (error) => error.name === "ValidationError"
  );
});

test("Room should reject invalid room type", async () => {
  const room = new Room({
    roomNumber: "A102",
    block: "A",
    floor: 1,
    roomType: "QUADRUPLE",
    capacity: 2,
    price: 4500
  });

  await assert.rejects(room.validate());
});

test("Room should reject occupancy greater than capacity", async () => {
  const room = new Room({
    roomNumber: "A103",
    block: "A",
    floor: 1,
    roomType: "DOUBLE",
    capacity: 2,
    occupied: 3,
    price: 5000
  });

  await assert.rejects(room.validate());
});

test("Room should reject negative capacity", async () => {
  const room = new Room({
    roomNumber: "A104",
    block: "A",
    floor: 1,
    roomType: "SINGLE",
    capacity: -1,
    price: 3000
  });

  await assert.rejects(room.validate());
});
