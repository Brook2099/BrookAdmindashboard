/* SIDEBAR */
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");

    if (window.innerWidth < 768) {
        sidebar.classList.toggle("show");
    } else {
        sidebar.classList.toggle("collapsed");
}
}

/* THEME */
function toggleTheme() {
    const theme = document.body.dataset.theme === "dark" ? "" : "dark";
    document.body.dataset.theme = theme;
    localStorage.setItem("theme", theme);
}
document.body.dataset.theme = localStorage.getItem("theme") || "";

/* KPI */
function updateKPI() {
    rev.textContent = Math.floor(Math.random() * 10000);
    orders.textContent = Math.floor(Math.random() * 500);
    users.textContent = Math.floor(Math.random() * 300);
    conv.textContent = (Math.random() * 10).toFixed(2);
}
updateKPI();
setInterval(updateKPI, 5000);

/* SEARCH */
function filterTable(value) {
    value = value.toLowerCase();
    document.querySelectorAll("#dataTable tbody tr").forEach(row => {
    row.style.display = row.innerText.toLowerCase().includes(value) ? "" : "none";
});
}

/* SORT */
let asc = true;
function sortTable() {
    const tbody = document.querySelector("#dataTable tbody");
    const rows = Array.from(tbody.rows);

    rows.sort((a, b) =>
        asc ? a.cells[2].innerText - b.cells[2].innerText
            : b.cells[2].innerText - a.cells[2].innerText
);

    asc = !asc;
    rows.forEach(r => tbody.appendChild(r));
}

/* BAR CHART (Animated) */
const barCanvas = document.getElementById("barChart");
const barCtx = barCanvas.getContext("2d");

function drawBarChart() {
    const data = Array.from({ length: 6 }, () => Math.random() * 120);
    let progress = 0;

    function animate() {
        progress += 0.05;
        barCtx.clearRect(0, 0, barCanvas.width, barCanvas.height);

        data.forEach((val, i) => {
            const height = val * progress;
            barCtx.fillStyle = "#6366f1";
            barCtx.fillRect(i * 60 + 30, 160 - height, 40, height);
        });

        if (progress < 1) requestAnimationFrame(animate);
    }

    animate();
}
drawBarChart();

/* PIE CHART */
const pieCanvas = document.getElementById("pieChart");
const pieCtx = pieCanvas.getContext("2d");

function drawPieChart() {
    const data = [40, 25, 20, 15];
    const colors = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];
    let start = 0;

    pieCtx.clearRect(0, 0, pieCanvas.width, pieCanvas.height);

    data.forEach((value, i) => {
        const angle = (value / 100) * Math.PI * 2;
        pieCtx.beginPath();
        pieCtx.moveTo(80, 80);
        pieCtx.arc(80, 80, 70, start, start + angle);
        pieCtx.fillStyle = colors[i];
        pieCtx.fill();
        start += angle;
    });
}
drawPieChart();

// Notification dropdown
function toggleNotifications(event) {
    event.stopPropagation();
    document.getElementById("notificationsDropdown").classList.toggle("show");
}

document.addEventListener("click", () => {
    document.getElementById("notificationsDropdown").classList.remove("show");
});