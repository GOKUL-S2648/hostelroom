
import test from "node:test";
import assert from "node:assert/strict";
import User from "../models/User.js";

test("User should be created with valid student data", async () => {
  const user = new User({
    name: "Test Student",
    email: "student@example.com",
    password: "hashedpassword123",
    phone: "9876543210",
    registerNumber: "TEST001"
  });

  await user.validate();

  assert.equal(user.role, "STUDENT");
  assert.equal(user.email, "student@example.com");
});

test("User should reject missing required fields", async () => {
  const user = new User({});

  await assert.rejects(
    user.validate(),
    (error) => error.name === "ValidationError"
  );
});

test("User should reject invalid email", async () => {
  const user = new User({
    name: "Test Student",
    email: "invalid-email",
    password: "hashedpassword123",
    phone: "9876543210",
    registerNumber: "TEST002"
  });

  await assert.rejects(user.validate());
});

test("User should reject invalid phone number", async () => {
  const user = new User({
    name: "Test Student",
    email: "student2@example.com",
    password: "hashedpassword123",
    phone: "12345",
    registerNumber: "TEST003"
  });

  await assert.rejects(user.validate());
});

test("User should reject an invalid role", async () => {
  const user = new User({
    name: "Test Student",
    email: "student3@example.com",
    password: "hashedpassword123",
    phone: "9876543210",
    registerNumber: "TEST004",
    role: "SUPERADMIN"
  });

  await assert.rejects(user.validate());
});
