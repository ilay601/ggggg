const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

// יבוא מנהלי המערכת מהתיקייה הנוכחית
const trendManager = require('./trendManager');
const registerSocketEvents = require('./socketHandler');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// הגדרת התיקייה הציבורית של המסכים והעיצובים
app.use(express.static(path.join(__dirname, '../public')));

// הפעלת מאזיני האירועים בזמן אמת
registerSocketEvents(io, trendManager);

// הפעלת השרת על פורט 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`=================================`);
    console.log(`🚀 השרת הראשי הופעל בהצלחה!`);
    console.log(`🌐 הכתובת שלך: http://localhost:${PORT}`);
    console.log(`=================================`);
});