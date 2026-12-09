# Process Monitor

## What it is
A process is a program that is currently running on a computer. Each process has its own Process ID (PID).

## Why it exists
Process monitoring helps us understand how applications use system resources such as memory and how long they have been running.

## How it works
- **PID:** A unique ID assigned to a running process.
- **Uptime:** The amount of time the process has been running.
- **Memory usage:** The amount of memory used by the process.
- **setInterval():** Runs a function repeatedly after a fixed time interval.

## What I built
I created a Process Monitor using Node.js. It displays the process ID, operating system platform, CPU architecture, uptime, and memory usage every two seconds.

## Interview trap
A program is a set of instructions stored in a file, whereas a process is an instance of a program that is currently running.

## Interview question
**Can one program have multiple processes?**

Yes. The same program can be started multiple times. Each running instance becomes a separate process with its own PID.

In my implementation, running `node monitor.js` in two terminals creates two separate processes with different PIDs.

## How to run
```bash
node monitor.js
```