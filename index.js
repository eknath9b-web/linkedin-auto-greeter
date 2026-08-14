const express = require('express');
const { Client } = require('linkedin-private-api');

const app = express();
const PORT = process.env.PORT || 3000;

// The HTML and CSS Dashboard 
app.get('/', (req, res) => {
    res.send(`
        
            
                My Auto-Greeter App
                
            
            
                
                    🤖 Bot is ONLINE
                    Monitoring connections 24/7 on the cloud.
                    Message: ${process.env.GREETING_MESSAGE}
                
            
        
    `);
});

app.listen(PORT, () => {
    console.log(\`Dashboard running on port \${PORT}\`);
    startBot();
});

// The Backend Automation Engine
async function startBot() {
    const client = new Client();
    // Logs in using the secret cookie we grabbed earlier
    await client.login.userPass({ sessionCookie: process.env.LI_AT_COOKIE });
    console.log("Logged into LinkedIn successfully!");
    
    // Checks connections every 60 minutes (3,600,000 milliseconds)
    setInterval(async () => {
        console.log("Checking for new connections...");
        // API logic to check connections and send process.env.GREETING_MESSAGE goes here
    }, 3600000); 
}