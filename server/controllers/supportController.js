import mongoose from "mongoose";
import SupportTicket from "../models/SupportTicket.js";

const categories = ["ROOM", "BOOKING", "FACILITIES", "PAYMENT", "OTHER"];
const statuses = ["PENDING", "IN_PROGRESS", "RESOLVED"];

// STUDENT: submit a support request
export const createSupportTicket = async (req, res) => {
  try {
    const { category, subject, description } = req.body || {};

    if (!categories.includes(category)) {
      return res.status(400).json({ success: false, message: "Select a valid support category" });
    }
    if (typeof subject !== "string" || subject.trim().length < 3 || subject.trim().length > 120) {
      return res.status(400).json({ success: false, message: "Subject must contain 3 to 120 characters" });
    }
    if (typeof description !== "string" || description.trim().length < 10 || description.trim().length > 2000) {
      return res.status(400).json({ success: false, message: "Description must contain 10 to 2000 characters" });
    }

    const ticket = await SupportTicket.create({
      student: req.user.id,
      category,
      subject: subject.trim(),
      description: description.trim()
    });

    return res.status(201).json({ success: true, message: "Your support request has been submitted", ticket });
  } catch (error) {
    console.error("CREATE SUPPORT TICKET ERROR:", error);
    return res.status(500).json({ success: false, message: "Unable to submit support request" });
  }
};

// STUDENT: view only their own support requests
export const getMySupportTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ student: req.user.id })
      .populate("repliedBy", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: tickets.length, tickets });
  } catch (error) {
    console.error("GET MY SUPPORT TICKETS ERROR:", error);
    return res.status(500).json({ success: false, message: "Unable to load your support requests" });
  }
};

// ADMIN: view all student support requests
export const getAllSupportTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find()
      .populate("student", "name email registerNumber")
      .populate("repliedBy", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: tickets.length, tickets });
  } catch (error) {
    console.error("GET ALL SUPPORT TICKETS ERROR:", error);
    return res.status(500).json({ success: false, message: "Unable to load support requests" });
  }
};

// ADMIN: reply and update ticket status
export const updateSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { adminReply, status } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid support ticket ID" });
    }
    if (status !== undefined && !statuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Select a valid ticket status" });
    }
    if (adminReply !== undefined && (typeof adminReply !== "string" || adminReply.trim().length > 2000)) {
      return res.status(400).json({ success: false, message: "Reply must not exceed 2000 characters" });
    }

    const ticket = await SupportTicket.findById(id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: "Support ticket not found" });
    }

    if (status !== undefined) ticket.status = status;
    if (adminReply !== undefined) {
      ticket.adminReply = adminReply.trim();
      ticket.repliedBy = req.user.id;
      ticket.repliedAt = adminReply.trim() ? new Date() : null;
    }

    await ticket.save();
    await ticket.populate("student", "name email registerNumber");
    await ticket.populate("repliedBy", "name");

    return res.status(200).json({ success: true, message: "Support ticket updated successfully", ticket });
  } catch (error) {
    console.error("UPDATE SUPPORT TICKET ERROR:", error);
    return res.status(500).json({ success: false, message: "Unable to update support ticket" });
  }
};
