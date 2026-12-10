
// Live clock
function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// Toast notification
function showMessage(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Add activity dynamically
function addActivity() {
    const activity = document.querySelector(".activity").cloneNode(true);
    activity.innerHTML = "✨ New activity added <small>Just now</small>";

    document.querySelector(".content .panel:nth-child(2)")
        .insertBefore(
            activity,
            document.querySelector(".action")
        );

    showMessage("Activity added successfully!");
}

// Revenue chart
const ctx = document.getElementById("revenueChart");

new Chart(ctx, {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Revenue ($)",
            data: [1200, 1900, 1500, 2800, 2400, 3500],
            borderColor: "#6979ed",
            backgroundColor: "rgba(105,121,237,0.15)",
            fill: true,
            tension: 0.4,
            pointRadius: 5
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true
            }
        }
    }
});
