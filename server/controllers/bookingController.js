
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

// 1. STUDENT: CREATE ROOM BOOKING
export const createBooking = async (req, res) => {
  try {
    const { roomId } = req.body || {};
    const studentId = req.user.id;

    if (!roomId || !mongoose.isValidObjectId(roomId)) {
      return res.status(400).json({
        success: false,
        message: "Valid Room ID is required"
      });
    }

    // Check existing active booking
    const existingBooking = await Booking.findOne({
      student: studentId,
      status: { $in: ["PENDING", "APPROVED"] }
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: "You already have an active booking"
      });
    }

    // Check room availability
    const room = await Room.findOne({
      _id: roomId,
      status: "AVAILABLE",
      $expr: { $lt: ["$occupied", "$capacity"] }
    });

    if (!room) {
      return res.status(400).json({
        success: false,
        message: "Room is not available"
      });
    }

    const booking = await Booking.create({
      student: studentId,
      room: roomId,
      status: "PENDING"
    });

    return res.status(201).json({
      success: true,
      message: "Room booking request submitted",
      booking
    });

  } catch (error) {
    console.error("CREATE BOOKING ERROR:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate booking request"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create booking"
    });
  }
};


// 2. STUDENT: VIEW OWN BOOKINGS
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      student: req.user.id
    })
      .populate("room")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("MY BOOKINGS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings"
    });
  }
};


// 3. ADMIN: VIEW ALL BOOKINGS
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("student", "name email registerNumber")
      .populate("room")
      .populate("approvedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("ALL BOOKINGS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch booking requests"
    });
  }
};


// 4. ADMIN: APPROVE BOOKING
export const approveBooking = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    let updatedBooking;

    await session.withTransaction(async () => {

      // Find pending booking
      const booking = await Booking.findOne({
        _id: id,
        status: "PENDING"
      }).session(session);

      if (!booking) {
        const error = new Error(
          "Booking not found or already processed"
        );
        error.statusCode = 404;
        throw error;
      }

      // Atomically allocate one available bed
      const room = await Room.findOneAndUpdate(
        {
          _id: booking.room,
          status: "AVAILABLE",
          $expr: {
            $lt: ["$occupied", "$capacity"]
          }
        },
        {
          $inc: { occupied: 1 }
        },
        {
          new: true,
          session,
          runValidators: true
        }
      );

      if (!room) {
        const error = new Error("Room is no longer available");
        error.statusCode = 400;
        throw error;
      }

      // Update room status
      if (room.occupied >= room.capacity) {
        room.status = "FULL";
        await room.save({ session });
      }

      // Update booking status
      booking.status = "APPROVED";
      booking.approvedBy = req.user.id;

      await booking.save({ session });

      updatedBooking = booking;
    });

    return res.status(200).json({
      success: true,
      message: "Booking approved successfully",
      booking: updatedBooking
    });

  } catch (error) {
    console.error("APPROVE BOOKING ERROR:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to approve booking"
    });

  } finally {
    await session.endSession();
  }
};


// 5. ADMIN: REJECT BOOKING
export const rejectBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { remarks } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    if (
      remarks !== undefined &&
      (typeof remarks !== "string" || remarks.trim().length > 500)
    ) {
      return res.status(400).json({
        success: false,
        message: "Remarks must be text with a maximum of 500 characters"
      });
    }

    const booking = await Booking.findOneAndUpdate(
      {
        _id: id,
        status: "PENDING"
      },
      {
        $set: {
          status: "REJECTED",
          approvedBy: req.user.id,
          remarks: remarks?.trim() || "Booking rejected by admin"
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or already processed"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking rejected successfully",
      booking
    });

  } catch (error) {
    console.error("REJECT BOOKING ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reject booking"
    });
  }
};
