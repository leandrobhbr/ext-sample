// Function to send a message to the active tab
function sendMessageToActiveTab() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
            chrome.tabs.sendMessage(tabs[0].id, { action: "fetchData" }, (response) => {
                console.log(response.data);
            });
        }
    });
}

// Call the function to send a message
sendMessageToActiveTab();
