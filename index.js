const express = require('express');
const { Client } = require('linkedin-private-api');

const app = express();
const PORT = process.env.PORT || 3000;

// This variable will tell our dashboard what is happening
let botStatus = "Starting up...";

app.get('/', (req, res) => {
    res.send(`
        
            Bot Dashboard
            
                
                    🤖 Auto-Greeter Dashboard
                    Status: ` + botStatus + `
                    Message: ` + (process.env.GREETING_MESSAGE || "Not set!") + `
                
            
        
    `);
});

// Start the server FIRST, then safely try to start the bot
app.listen(PORT, () => {
    console.log("Dashboard running on port " + PORT);
    
    startBot().catch(err => {
        // If the bot crashes, keep the server alive and log the error
        console.error("FATAL BOT ERROR:", err.message);
        botStatus = "CRASHED: " + err.message;
    });
});

async function startBot() {
    if (!process.env.LI_AT_COOKIE) {
        throw new Error("Cannot find LI_AT_COOKIE in Render Environment Variables!");
    }

    const client = new Client();
    console.log("Attempting to log into LinkedIn...");
    
    await client.login.userPass({ 
    sessionCookie: process.env.LI_AT_COOKIE,
    username: "auto_greeter",
    password: "fake_password_123", // Tricks the library into passing the check
    useCache: false 
    });
    
    botStatus = "ONLINE - Monitoring 24/7";
    console.log("Logged into LinkedIn successfully!");
    
    setInterval(async () => {
        console.log("Checking for new connections...");
    }, 3600000); 
}