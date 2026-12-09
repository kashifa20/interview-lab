
console.log("===== PROCESS MONITOR =====");

console.log("Process ID:", process.pid);
console.log("Platform:", process.platform);
console.log("Architecture:", process.arch);

function showStats() {
    const uptime = process.uptime();
    const memory = process.memoryUsage().rss / (1024 * 1024);

    console.log("--------------------------");
    console.log("Uptime:", uptime.toFixed(2), "seconds");
    console.log("Memory:", memory.toFixed(2), "MB");
}

setInterval(showStats, 2000);
