let userName = localStorage.getItem("username") || "";

let historyData = JSON.parse(localStorage.getItem("history")) || [];

function login() {
    isLoggedIn = true;
    document.getElementById("userType").innerText = "✅ Logged-in User";
}

function logout() {
    isLoggedIn = false;
    document.getElementById("userType").innerText = "👤 Guest User (No Login)";
}

let isLoggedIn = false;

window.onload = () => {
    if (!isLoggedIn) {
        document.getElementById("userType").innerText = "👤 Guest User (No Login)";
    }

    if (userName) {
        document.getElementById("profileName").innerText = "👤 Welcome, " + userName;
    }

    renderHistory();
};

let timer = null;

function calculateAge() {
    const dob = document.getElementById("dob").value;

    if (!dob) {
        alert("Please select your birth date");
        return;
    }

    if (timer) {
        clearInterval(timer); // আগের টাইমার বন্ধ করবে
    }

    const birthDate = new Date(dob);
  
saveHistory(dob);

    timer = setInterval(() => {
        const now = new Date();
        const diff = now - birthDate;

        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours   = Math.floor(minutes / 60);
        const days    = Math.floor(hours / 24);
        const years   = Math.floor(days / 365);

        document.getElementById("result").innerHTML = `
            <div class="box">Years: ${years}</div>
            <div class="box">Days: ${days}</div>
            <div class="box">Hours: ${hours}</div>
            <div class="box">Minutes: ${minutes}</div>
            <div class="box">Seconds: ${seconds}</div>
        `;
    }, 1000);
}

function saveHistory(dob) {
    if (!isLoggedIn) return;

    const time = new Date().toLocaleString();
    historyData.push(`DOB: ${dob} | Checked at: ${time}`);
    localStorage.setItem("history", JSON.stringify(historyData));
    renderHistory();
}

function renderHistory() {
    const list = document.getElementById("history");
    list.innerHTML = "";

    historyData.forEach(item => {
        const li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}
function clearHistory() {
    if (!isLoggedIn) {
        alert("Please login to clear history");
        return;
    }

    historyData = [];
    localStorage.removeItem("history");
    renderHistory();
}
function saveName() {
    if (!isLoggedIn) {
        alert("Please login first");
        return;
    }

    const name = document.getElementById("username").value;
    if (!name) return;

    userName = name;
    localStorage.setItem("username", name);
    document.getElementById("profileName").innerText = "👤 Welcome, " + name;
}
