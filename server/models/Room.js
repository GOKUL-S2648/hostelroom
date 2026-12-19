
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },

    block: {
      type: String,
      required: true,
      trim: true
    },

    floor: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Floor must be a whole number"
      }
    },

    roomType: {
      type: String,
      enum: ["SINGLE", "DOUBLE", "TRIPLE"],
      required: true
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Capacity must be a whole number"
      }
    },

    occupied: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Occupied beds must be a whole number"
      }
    },

    facilities: [{
      type: String,
      trim: true
    }],

    price: {
      type: Number,
      required: true,
      min: 0
    },

    status: {
      type: String,
      enum: ["AVAILABLE", "FULL", "MAINTENANCE"],
      default: "AVAILABLE"
    }
  },
  { timestamps: true }
);

// Validate room occupancy
roomSchema.pre("validate", function () {
  if (this.occupied > this.capacity) {
    this.invalidate(
      "occupied",
      "Occupied beds cannot exceed room capacity"
    );
  }
});

const Room = mongoose.model("Room", roomSchema);

export default Room;
