const express = require('express');

const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(express.json());

app.use('/api/profiles', profileRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Centralized error handling
app.use((err, req, res, next) => {
    console.error(err.message);

    const status = err.status || 500;

    res.status(status).json({
        error: status === 400
            ? "Invalid JSON"
            : "Internal Server Error"
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});