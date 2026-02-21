// 📊 Line Chart (Intrusion Attempts)
const intrusionCtx = document.getElementById("intrusionChart");

new Chart(intrusionCtx, {
    type: "line",
    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
            label: "Intrusions",
            data: [12, 19, 8, 15, 22, 17, 30],
            borderColor: "#00eaff",
            borderWidth: 2,
            tension: 0.3
        }]
    },
    options: {
        plugins: { legend: { labels: { color: "white" } } },
        scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } }
        }
    }
});

// 🥧 Pie Chart (Alert Types)
const pieCtx = document.getElementById("alertPie");

new Chart(pieCtx, {
    type: "pie",
    data: {
        labels: ["Critical", "Warning", "Info"],
        datasets: [{
            data: [14, 32, 87],
            backgroundColor: ["#ff4d4d", "#ffcc33", "#3bbaff"]
        }]
    }
});
