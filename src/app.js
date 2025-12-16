require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./middlewares/errorHandler');
const bookRoutes = require('./routes/books.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Middleware Global
app.use(express.json());
app.use(helmet()); // Secure Headers [cite: 62]
app.use(cors());   // Cross-Origin Resource Sharing [cite: 63]
app.use(morgan("combined")); // Logging Request [cite: 65]

// 2. Rate Limiter (Mencegah Spam/DDoS) [cite: 67-71]
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: 100, // limit 100 request per IP
    message: { status: "fail", message: "Terlalu banyak request, coba lagi nanti."}
});
app.use(limiter);

// 3. Routing API Books
app.use('/api/books', bookRoutes);

// 4. Endpoint Monitoring (Health Check) [cite: 77-79]
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: "ok", 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Endpoint Info (Metadata) 
app.get('/api/info', (req, res) => {
    res.status(200).json({
        service: "Books API Service",
        version: "1.0.0"
    });
});

// 5. Handling 404 & Global Error
app.use((req, res, next) => {
    res.status(404).json({ status: "fail", message: "Endpoint not found" });
});
app.use(errorHandler); // [cite: 82]

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));