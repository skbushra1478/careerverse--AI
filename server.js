const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* =====================================================
   HOME
===================================================== */

app.get("/", (req, res) => {
    res.send("CareerVerse AI backend is running!");
});


/* =====================================================
   INTERNSHIP TRACKER
===================================================== */

let internships = [];

// GET all internships
app.get("/api/internships", (req, res) => {
    res.json(internships);
});

// ADD internship
app.post("/api/internships", (req, res) => {

    const internship = {
        id: Date.now(),
        company: req.body.company,
        role: req.body.role,
        status: req.body.status,
        date: req.body.date
    };

    internships.push(internship);

    res.status(201).json({
        message: "Internship added successfully",
        internship: internship
    });
});

// UPDATE internship
app.put("/api/internships/:id", (req, res) => {

    const id = Number(req.params.id);

    const internship = internships.find(
        item => item.id === id
    );

    if (!internship) {
        return res.status(404).json({
            message: "Internship not found"
        });
    }

    internship.company =
        req.body.company ?? internship.company;

    internship.role =
        req.body.role ?? internship.role;

    internship.status =
        req.body.status ?? internship.status;

    internship.date =
        req.body.date ?? internship.date;

    res.json({
        message: "Internship updated successfully",
        internship: internship
    });
});

// DELETE internship
app.delete("/api/internships/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = internships.findIndex(
        item => item.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Internship not found"
        });
    }

    internships.splice(index, 1);

    res.json({
        message: "Internship deleted successfully"
    });
});


/* =====================================================
   CALENDAR
===================================================== */

let calendarEvents = [];

// GET all calendar events
app.get("/api/calendar", (req, res) => {

    res.json(calendarEvents);

});

// ADD calendar event
app.post("/api/calendar", (req, res) => {

    const event = {

        id: Date.now(),

        title: req.body.title,

        date: req.body.date,

        time: req.body.time,

        type: req.body.type,

        description: req.body.description

    };

    calendarEvents.push(event);

    res.status(201).json({

        message: "Calendar event added successfully",

        event: event

    });

});

// UPDATE calendar event
app.put("/api/calendar/:id", (req, res) => {

    const id = Number(req.params.id);

    const event = calendarEvents.find(
        item => item.id === id
    );

    if (!event) {

        return res.status(404).json({

            message: "Calendar event not found"

        });

    }

    event.title =
        req.body.title ?? event.title;

    event.date =
        req.body.date ?? event.date;

    event.time =
        req.body.time ?? event.time;

    event.type =
        req.body.type ?? event.type;

    event.description =
        req.body.description ?? event.description;

    res.json({

        message: "Calendar event updated successfully",

        event: event

    });

});

// DELETE calendar event
app.delete("/api/calendar/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = calendarEvents.findIndex(
        item => item.id === id
    );

    if (index === -1) {

        return res.status(404).json({

            message: "Calendar event not found"

        });

    }

    calendarEvents.splice(index, 1);

    res.json({

        message: "Calendar event deleted successfully"

    });

});


/* =====================================================
   START SERVER
===================================================== */

app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});