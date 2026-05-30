const statusText = document.querySelector("#statusText");
const statusDot = document.querySelector(".status-dot");

const statuses = {
  online: { label: "online", color: "#22c55e" },
  idle: { label: "idle", color: "#f59e0b" },
  dnd: { label: "dnd", color: "#ef4444" },
  offline: { label: "offline", color: "#6b7280" },
};

async function updateDiscordStatus() {
  try {
    const response = await fetch(`https://api.lanyard.rest/v1/users/879776205660880926`);
    const result = await response.json();
    const current = statuses[result?.data?.discord_status] || statuses.offline;

    statusText.textContent = current.label;
    statusDot.style.backgroundColor = current.color;
  } catch {
    statusText.textContent = "offline";
    statusDot.style.backgroundColor = statuses.offline.color;
  }
}

updateDiscordStatus();
setInterval(updateDiscordStatus, 30000);
