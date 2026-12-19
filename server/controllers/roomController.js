
import mongoose from "mongoose";
import Room from "../models/Room.js";
import Booking from "../models/Booking.js";

const ROOM_TYPES = ["SINGLE", "DOUBLE", "TRIPLE"];
const ROOM_STATUSES = ["AVAILABLE", "FULL", "MAINTENANCE"];

const validateRoomData = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.roomNumber !== undefined) {
    if (
      typeof data.roomNumber !== "string" ||
      !data.roomNumber.trim()
    ) {
      errors.push("Valid room number is required");
    }
  }

  if (!isUpdate || data.block !== undefined) {
    if (typeof data.block !== "string" || !data.block.trim()) {
      errors.push("Valid block is required");
    }
  }

  if (!isUpdate || data.floor !== undefined) {
    if (
      !Number.isInteger(Number(data.floor)) ||
      Number(data.floor) < 0
    ) {
      errors.push("Floor must be a non-negative whole number");
    }
  }

  if (!isUpdate || data.roomType !== undefined) {
    if (!ROOM_TYPES.includes(data.roomType)) {
      errors.push("Invalid room type");
    }
  }

  if (!isUpdate || data.capacity !== undefined) {
    if (
      !Number.isInteger(Number(data.capacity)) ||
      Number(data.capacity) <= 0
    ) {
      errors.push("Capacity must be a positive whole number");
    }
  }

  if (!isUpdate || data.price !== undefined) {
    if (
      !Number.isFinite(Number(data.price)) ||
      Number(data.price) < 0
    ) {
      errors.push("Price must be a valid non-negative number");
    }
  }

  if (data.occupied !== undefined) {
    if (
      !Number.isInteger(Number(data.occupied)) ||
      Number(data.occupied) < 0
    ) {
      errors.push("Occupied beds must be a non-negative whole number");
    }
  }

  if (data.status !== undefined && !ROOM_STATUSES.includes(data.status)) {
    errors.push("Invalid room status");
  }

  if (
    data.facilities !== undefined &&
    (
      !Array.isArray(data.facilities) ||
      !data.facilities.every(
        item => typeof item === "string" && item.trim()
      )
    )
  ) {
    errors.push("Facilities must be an array of valid strings");
  }

  return errors;
};


// 1. ADD NEW ROOM
export const addRoom = async (req, res) => {
  try {
    const data = req.body || {};

    const errors = validateRoomData(data);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors[0]
      });
    }

    const {
      roomNumber,
      block,
      floor,
      roomType,
      capacity,
      occupied = 0,
      facilities = [],
      price,
      status = "AVAILABLE"
    } = data;

    if (Number(occupied) > Number(capacity)) {
      return res.status(400).json({
        success: false,
        message: "Occupied beds cannot exceed room capacity"
      });
    }

    const normalizedRoomNumber = roomNumber.trim().toUpperCase();

    const existingRoom = await Room.findOne({
      roomNumber: normalizedRoomNumber
    });

    if (existingRoom) {
      return res.status(409).json({
        success: false,
        message: "Room already exists"
      });
    }

    const room = await Room.create({
      roomNumber: normalizedRoomNumber,
      block: block.trim(),
      floor: Number(floor),
      roomType,
      capacity: Number(capacity),
      occupied: Number(occupied),
      facilities: facilities.map(item => item.trim()),
      price: Number(price),
      status
    });

    return res.status(201).json({
      success: true,
      message: "Room added successfully",
      room
    });

  } catch (error) {
    console.error("ADD ROOM ERROR:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Room number already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid room details"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to add room"
    });
  }
};


// 2. GET ALL ROOMS
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ roomNumber: 1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms
    });

  } catch (error) {
    console.error("GET ROOMS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch rooms"
    });
  }
};


// 3. GET ROOM BY ID
export const getRoomById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid room ID"
      });
    }

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found"
      });
    }

    return res.status(200).json({
      success: true,
      room
    });

  } catch (error) {
    console.error("GET ROOM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch room"
    });
  }
};


// 4. UPDATE ROOM
export const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid room ID"
      });
    }

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found"
      });
    }

    const allowedFields = [
      "roomNumber",
      "block",
      "floor",
      "roomType",
      "capacity",
      "facilities",
      "price",
      "status"
    ];

    const invalidField = Object.keys(data).some(
      field => !allowedFields.includes(field)
    );

    if (invalidField) {
      return res.status(400).json({
        success: false,
        message: "One or more fields cannot be updated"
      });
    }

    const errors = validateRoomData(data, true);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors[0]
      });
    }

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        room[field] = data[field];
      }
    }

    if (data.roomNumber !== undefined) {
      room.roomNumber = data.roomNumber.trim().toUpperCase();
    }

    if (data.block !== undefined) {
      room.block = data.block.trim();
    }

    if (data.floor !== undefined) {
      room.floor = Number(data.floor);
    }

    if (data.capacity !== undefined) {
      room.capacity = Number(data.capacity);
    }

    if (data.price !== undefined) {
      room.price = Number(data.price);
    }

    if (data.facilities !== undefined) {
      room.facilities = data.facilities.map(item => item.trim());
    }

    if (room.capacity < room.occupied) {
      return res.status(400).json({
        success: false,
        message: "Capacity cannot be less than occupied beds"
      });
    }

    await room.save();

    return res.status(200).json({
      success: true,
      message: "Room updated successfully",
      room
    });

  } catch (error) {
    console.error("UPDATE ROOM ERROR:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Room number already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid room details"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update room"
    });
  }
};


// 5. DELETE ROOM
export const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid room ID"
      });
    }

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found"
      });
    }

    // Prevent deletion if booking records exist
    const existingBooking = await Booking.findOne({
      room: id
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete a room that has booking records"
      });
    }

    if (room.occupied > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete an occupied room"
      });
    }

    await room.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Room deleted successfully"
    });

  } catch (error) {
    console.error("DELETE ROOM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete room"
    });
  }
};
