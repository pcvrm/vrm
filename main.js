// Discord Widget Integration for Server ID: 1490043455819350046
async function fetchDiscord() {
    try {
        // Fetching the JSON data from the specific guild ID provided
        const response = await fetch(`https://discord.com/api/guilds/1490043455819350046/widget.json`);
        const data = await response.json();
        
        // Get the number of online members
        const onlineCount = data.presence_count || 0;
        
        // Update the Discord Card status
        const statusElement = document.getElementById('discord-status');
        if (statusElement) {
            statusElement.innerHTML = `<span class="status-dot"></span>${onlineCount} Online`;
        }
        
        // Update the Footer count
        const footerElement = document.getElementById('member-count-footer');
        if (footerElement) {
            footerElement.innerText = `${onlineCount} Members Online`;
        }
    } catch (e) {
        console.error("Discord Widget not enabled or error fetching:", e);
        document.getElementById('discord-status').innerText = "View Server";
    }
}

// Call the function
fetchDiscord();

// Refresh the data every 30 seconds to keep it live
setInterval(fetchDiscord, 30000);
