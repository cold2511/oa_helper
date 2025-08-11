const express = require("express");
const path = require("path");
const http = require("http");
const WebSocket = require("ws");
const robot = require("robotjs");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve static files (frontend)
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Simulate human typing
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeLikeHuman(text) {
    for (let char of text) {
        if (char === "\n") {
            robot.keyTap("enter");
            await sleep(200); // Pause after newline
        } else if (char === "\t") {
            robot.keyTap("tab");
            await sleep(50);
        } else {
            robot.typeString(char);
            await sleep(10 + Math.random() * 50); // Random human delay
        }
    }
}

// API to receive code
app.post("/type-code", async (req, res) => {
    const { code } = req.body;

    if (!code) return res.status(400).json({ error: "No code provided" });

    console.log("Typing started...");
    await typeLikeHuman(code);
    console.log("Typing finished.");

    res.json({ success: true });
});

const PORT = 3000;
server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
});
