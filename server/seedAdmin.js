
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const {
      ADMIN_NAME,
      ADMIN_EMAIL,
      ADMIN_PASSWORD,
      ADMIN_PHONE,
      ADMIN_REGISTER_NUMBER
    } = process.env;

    // Validate admin environment variables
    if (
      !ADMIN_NAME ||
      !ADMIN_EMAIL ||
      !ADMIN_PASSWORD ||
      !ADMIN_PHONE ||
      !ADMIN_REGISTER_NUMBER
    ) {
      throw new Error("Admin environment variables are missing");
    }

    const email = ADMIN_EMAIL.trim().toLowerCase();

    // Hash password before checking or creating admin
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    // Check whether admin already exists
    const existingAdmin = await User.findOne({
      email,
      role: "ADMIN"
    });

    if (existingAdmin) {
      existingAdmin.name = ADMIN_NAME;
      existingAdmin.password = hashedPassword;
      existingAdmin.phone = ADMIN_PHONE;
      existingAdmin.registerNumber = ADMIN_REGISTER_NUMBER;

      await existingAdmin.save();

      console.log("Existing admin password updated successfully");
      return;
    }

    // Check duplicate email or register number
    const existingUser = await User.findOne({
      $or: [
        { email },
        { registerNumber: ADMIN_REGISTER_NUMBER }
      ]
    });

    if (existingUser) {
      throw new Error("Email or register number is already used");
    }

    // Create new admin
    await User.create({
      name: ADMIN_NAME,
      email,
      password: hashedPassword,
      phone: ADMIN_PHONE,
      registerNumber: ADMIN_REGISTER_NUMBER,
      role: "ADMIN"
    });

    console.log("Admin account created successfully");
    console.log("Admin Email:", email);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed");
  }
};

createAdmin();
