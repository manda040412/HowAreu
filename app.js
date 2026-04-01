const SUPABASE_URL = "https://fwnykmmpvsffziqmlrjw.supabase.co";
const SUPABASE_KEY = "sb_publishable_M6RpV-dAtf0ustyorkovEQ_Tmq0etKp";

// ambil user
const params = new URLSearchParams(window.location.search);
const username = params.get("user") || "Teman";

document.getElementById("greet").innerText = `Halo ${username} 🫧`;
document.getElementById("user").innerText = `Untuk ${username}`;

let selectedMood = null;

// pindah screen
function show(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// landing → form (3 detik)
setTimeout(() => {
    show("form");
}, 3000);

// pilih mood
function selectMood(el, mood) {
    document.querySelectorAll(".mood").forEach(m => m.classList.remove("selected"));
    el.classList.add("selected");
    selectedMood = mood;
}

function handleSocial() {
    const value = document.getElementById("social").value;
    const box = document.getElementById("durationBox");

    if (value === "alone") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

// kirim
async function saveMood() {
    if (!selectedMood) {
        alert("Pilih mood dulu!");
        return;
    }

    const note = document.getElementById("note").value;
    const social = document.getElementById("social").value;
    const duration = document.getElementById("duration").value;

    await fetch(`${SUPABASE_URL}/rest/v1/moods`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY,
            "Authorization": `Bearer ${SUPABASE_KEY}`
        },
        body: JSON.stringify({
            name: username,
            mood: selectedMood,
            note,
            social,
            duration
        })
    });

    show("thanks");

    // optional: auto close feeling (UX nice)
    setTimeout(() => {
        window.close();
    }, 4000);
}