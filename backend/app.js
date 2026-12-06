// start your backend for the project with this file
const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '../frontend')));

const rooms = {
    1: { name: "Conference Room", capacity: 20 },
    2: { name: "Study Room A", capacity: 6 },
    3: { name: "Study Room B", capacity: 6 },
    4: { name: "Event Room", capacity: 50 },
    5: { name: "Meeting Room", capacity: 12 }
};

const bookings = {};

app.get('/api/rooms', (req, res) => {
    res.json(rooms);
});

app.get('/api/bookings', (req, res) => {
    const roomID = req.query.roomId;
    const date = req.query.date;
    const startTime = req.query.startTime;
    const endTime = req.query.endTime;

    if (!rooms[roomId]) {
        return res.status(404).json({
            message: "Room not found."
        });
    }

    if (!date || !startTime || !endTime ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !/^\d{2}:\d{2}$/.test(startTime) ||
        !/^\d{2}:\d{2}$/.test(endTime) ||
        !Number.isFinite(Date.parse(date + "T00:00:00z")) ||
        startTime >= endTime ||
        startTime < "08:00" ||
        endTime > "22:00") {
            return res.status(400).json({
                message: "Please provide a valid date and time between 8 AM and 10 PM."
            });
        }

        const roomBookings = bookings[roomId] || [];

        const conflict = roomBookings.some(booking => {
            return booking.date === date &&
                   startTime < booking.endTime &&
                   endTime > booking.startTime;
        });

        res.json({
            roomId: roomId,
            roomName: rooms[roomId].name,
            available: !conflict,
            message: conflict
                ? "This room is already booked during that time."
                : "This room is available."
        });
    });

app.post('/api/bookings', (req, res) => {
    const { name, email, roomId, date, startTime, endTime } = req.body;

    if (!name || !email || !roomId || !date ||
        !startTime || !endTime) {
            return res.status(400).json({
                message: "Please complete all booking fields."
            });
        }

        if (!rooms[roomId]) {
            return res.status(404).json({
                message: "Room not found."
            });
        }

        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!validEmail.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        if (!/^\d{4}--\d{2}--\d{2}$/.test(date) ||
            !Number.isFinite(Date.parse(date + "T00:00:00z")) ||
            !/^\d{2}:\d{2}$/.test(startTime) ||
            !/^\d{2}:\d{2}$/.test(endTime) ||
            startTime >= endTime ||
            startTime < "08:00" ||
            endTime > "22:00") {
            return res.status(400).json({
                message: "Please enter a valid date and time."
            });
        }

        const roomBookings = bookings[roomId] || [];

        const conflict = roomBookings.some(booking => {
            return booking.date === date &&
                startTime < booking.endTime &&
                endTime > booking.startTime;
        });

        if (conflict) {
            return res.status(409).json({
                message: "Booking declined. This room is already reserved during that time."
            });
        }

        const newBooking = {
            name,
            email,
            roomId,
            roomName: rooms[roomId].name,
            date,
            startTime,
            endTime
        };

        if (!bookings[roomId]) {
            bookings[roomId] = [];
        }

        bookings[roomId].push(newBooking);

        res.status(201).json({
            message: "Booking confirmed!",
            booking: newBooking
        });
    });

    app.listen(PORT, () => {
        console.log(`UH Sugar Land Student Center running at http://localhost:${PORT}`);
    });