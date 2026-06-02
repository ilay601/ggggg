let currentTrend = {
    id: 0,
    title: "אין טרנד פעיל כרגע - מחכים לעדכון של עילי",
    user: "מערכת",
    time: ""
};
let pendingTrends = [];
const trendManager = {
    getInitData() { return { currentTrend, pendingTrends }; },
    addSuggestion(user, title) {
        const newSuggestion = {
            id: Date.now(),
            title: title,
            user: user,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        pendingTrends.push(newSuggestion);
        return pendingTrends;
    },
    approveTrend(trendId) {
        const trendIndex = pendingTrends.findIndex(t => t.id === trendId);
        if (trendIndex !== -1) {
            currentTrend = pendingTrends[trendIndex];
            pendingTrends.splice(trendIndex, 1);
            return { currentTrend, pendingTrends };
        }
        return null;
    },
    rejectTrend(trendId) {
        pendingTrends = pendingTrends.filter(t => t.id !== trendId);
        return pendingTrends;
    }
};
module.exports = trendManager;
