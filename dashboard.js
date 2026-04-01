const SUPABASE_URL = "https://fwnykmmpvsffziqmlrjw.supabase.co";
const SUPABASE_KEY = "sb_publishable_M6RpV-dAtf0ustyorkovEQ_Tmq0etKp";

const moodEmoji = {
    "Amazing": "🤩",
    "Happy": "😊",
    "Neutral": "😐",
    "Sad": "😢",
    "Awful": "😩"
};

async function loadData() {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/moods?select=*&order=created_at.desc`, {
            headers: {
                "apikey": SUPABASE_KEY,
                "Authorization": `Bearer ${SUPABASE_KEY}`
            }
        });

        const data = await res.json();

        if (data.length === 0) {
            document.getElementById("data").innerHTML = '<div class="empty">Belum ada data mood 🌊</div>';
            return;
        }

        let html = "";

        data.forEach(d => {
            const emoji = moodEmoji[d.mood] || "😊";
            const date = new Date(d.created_at).toLocaleDateString('id-ID', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            html += `
                <div class="mood-card">
                    <h3><span class="mood-emoji">${emoji}</span>${d.name}</h3>
                    <span class="mood-tag">${d.mood}</span>
                    ${d.note ? `<p>${d.note}</p>` : ''}
                    <p>
                        ${d.social === 'alone' ? '🤫 Mau sendiri' : '💬 Pengen ngobrol'}
                        ${d.social === 'alone' && d.duration ? ` - ${d.duration}` : ''}
                    </p>
                    <div class="meta">📅 ${date}</div>
                </div>
            `;
        });

        document.getElementById("data").innerHTML = html;
    } catch (e) {
        document.getElementById("data").innerHTML = '<div class="empty">Error loading data 😢</div>';
        console.error(e);
    }
}

loadData();