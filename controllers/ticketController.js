const fs = require("fs");
const path = require ("path");

const filePath = path.join(__dirname, "../data/tickets.json");

const getTickets = (req,res) => {
    const data = fs.readFileSync(filePath, "utf8");
    const tickets = JSON.parse(data);

    res.status(200).json(tickets);
}

const getTicketById = (req, res) => {
    const data = fs.readFileSync(filePath, "utf8");
    const tickets = JSON.parse(data);

    const id = Number(req.params.id);
    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        return res.status(404).json({
            message: "Ticket not found"
        });
    }

    res.status(200).json(ticket);
};

const createTicket = (req, res) => {
    const data = fs.readFileSync(filePath, "utf8");
    const tickets = JSON.parse(data);

let newId;

if (tickets.length > 0) {
    newId = Math.max(...tickets.map(t => t.id)) + 1;
} else {
    newId = 1;
}

    const newTicket = {
        id: newId,
        description: req.body.description,
        employee: req.body.employee,
        department: req.body.department,
        priority: req.body.priority,
        status: "open",
        assignee: null,
        createdAt: new Date().toISOString()
    };

    tickets.push(newTicket);

    fs.writeFileSync(filePath, JSON.stringify(tickets));

    res.status(201).json(newTicket);
};

const updateTicket = (req, res) => {
    const data = fs.readFileSync(filePath, "utf8");
    const tickets = JSON.parse(data);

    const id = Number(req.params.id);
    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        return res.status(404).json({
            message: "Ticket not found"
        });
    }

    const { description, priority, status, assignee } = req.body;

    if (description !== undefined) {
        ticket.description = description;
    }

    if (priority !== undefined) {
        ticket.priority = priority;
    }

    if (status !== undefined) {
        ticket.status = status;
    }

    if (assignee !== undefined) {
        ticket.assignee = assignee;
    }

    fs.writeFileSync(filePath, JSON.stringify(tickets, null, 4));

    res.status(200).json(ticket);
};

const deleteTicket = (req, res) => {
    const data = fs.readFileSync(filePath, "utf8");
    const tickets = JSON.parse(data);

    const id = Number(req.params.id);
    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        return res.status(404).json({
            message: "Ticket not found"
        });
    }

    const updatedTickets = tickets.filter(t => t.id !== id);

    fs.writeFileSync(filePath, JSON.stringify(updatedTickets, null, 4));

    res.status(200).json({
        message: "Ticket deleted successfully"
    });
};

const autoAssignTicket = (req, res) => {
    const tickets = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const staffPath = path.join(__dirname, "../data/staff.json");
    const staff = JSON.parse(fs.readFileSync(staffPath, "utf8"));

    const id = Number(req.params.id);
    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.assignee || ticket.status === "closed" || ticket.status === "resolved") {
        return res.status(400).json({
            message: "Ticket cannot be assigned"
        });
    }

    let selectedPerson = staff[0];
    let minWorkload = Infinity;

    for (const person of staff) {
        const workload = tickets.filter(t =>
            t.assignee === person &&
            t.status !== "resolved" &&
            t.status !== "closed"
        ).length;

        if (workload < minWorkload) {
            minWorkload = workload;
            selectedPerson = person;
        }
    }

    ticket.assignee = selectedPerson;
    ticket.status = "assigned";

    fs.writeFileSync(filePath, JSON.stringify(tickets, null, 4));

    res.status(200).json(ticket);
};

const getOverdueTickets = (req, res) => {
    const tickets = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const limits = {
        critical: 1,
        high: 4,
        medium: 24,
        low: 48
    };

    const overdueTickets = tickets.filter(t => {
        if (t.status === "resolved" || t.status === "closed") {
            return false;
        }

        const limit = limits[t.priority] || 24;
        const elapsed = (Date.now() - new Date(t.createdAt).getTime()) / 3600000;

        return elapsed > limit;
    });

    res.status(200).json(overdueTickets);
};

const getSummary = (req, res) => {
    const tickets = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const staffPath = path.join(__dirname, "../data/staff.json");
    const staff = JSON.parse(fs.readFileSync(staffPath, "utf8"));

    const activeTickets = tickets.filter(t =>
        t.status !== "resolved" && t.status !== "closed"
    );

    const summary = {
        totalTickets: tickets.length,
        activeTickets: activeTickets.length,
        completedTickets: tickets.length - activeTickets.length,
        unassignedTickets: activeTickets.filter(t => !t.assignee).length,

        staffWorkload: staff.map(person => ({
            name: person,
            activeTickets: activeTickets.filter(t => t.assignee === person).length
        }))
    };

    res.status(200).json(summary);
};

module.exports = { 
    getTickets, 
    getTicketById, 
    createTicket, 
    updateTicket , 
    deleteTicket ,
    autoAssignTicket,
    getOverdueTickets,
    getSummary
};
