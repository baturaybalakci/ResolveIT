const express = require("express");

const router = express.Router();
const { getTickets, getOverdueTickets,getSummary, getTicketById, createTicket, updateTicket, deleteTicket, autoAssignTicket } 
= require("../controllers/ticketController");

router.get("/", getTickets);
router.get("/overdue", getOverdueTickets);
router.get("/summary", getSummary);
router.get("/:id", getTicketById);
router.post("/", createTicket);
router.put("/:id", updateTicket);
router.delete("/:id", deleteTicket);
router.patch("/:id/assign", autoAssignTicket);

module.exports = router;