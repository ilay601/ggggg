// פונקציה שמייצרת את שורת ההצעה שתופיע בפאנל הניהול של עילי
function createSuggestionRow(trend) {
    return `
        <div class="pending-box" id="trend-${trend.id}">
            <p><strong>${trend.user}</strong> מציע את הטרנד:</p>
            <div style="font-size: 18px; font-weight: bold; margin: 8px 0; color: #075e54;">
                "${trend.title}"
            </div>
            <small style="color: gray; display: block;">נשלח בשעה: ${trend.time}</small>
            
            <div class="admin-actions">
                <button class="btn-approve" onclick="approveTrend(${trend.id})">✅ אשר והפץ</button>
                <button class="btn-reject" onclick="rejectTrend(${trend.id})">❌ פסול ומחק</button>
            </div>
        </div>
    `;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = createSuggestionRow;
}