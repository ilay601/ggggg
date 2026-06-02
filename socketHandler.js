function registerSocketEvents(io, trendManager) {
    io.on('connection', (socket) => {
        console.log(`🔌 משתמש חדש התחבר למערכת: ${socket.id}`);
        socket.emit('init_data', trendManager.getInitData());
        socket.on('suggest_trend', (data) => {
            const updatedPendingList = trendManager.addSuggestion(data.user, data.title);
            io.emit('new_pending_trend', updatedPendingList);
        });
        socket.on('approve_trend', (trendId) => {
            const result = trendManager.approveTrend(trendId);
            if (result) {
                io.emit('trend_updated', result.currentTrend);
                io.emit('new_pending_trend', result.pendingTrends);
            }
        });
        socket.on('reject_trend', (trendId) => {
            const updatedPendingList = trendManager.rejectTrend(trendId);
            io.emit('new_pending_trend', updatedPendingList);
        });
        socket.on('disconnect', () => {
            console.log(`❌ משתמש התנתק מהשרת: ${socket.id}`);
        });
    });
}
module.exports = registerSocketEvents;
