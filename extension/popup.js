document.addEventListener('DOMContentLoaded', () => {
    const saveBtn = document.getElementById('save-job-btn');
    const generateBtn = document.getElementById('gen-proposal-btn');
    const jobTitleStatus = document.getElementById('job-title');
    const statusDiv = document.getElementById('status');

    let currentJob = null;

    // Detect if we are on a valid domain and request DOM data
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs[0];
        if (tab.url && (tab.url.includes("upwork.com") || tab.url.includes("linkedin.com/jobs"))) {
            chrome.tabs.sendMessage(tab.id, { action: "GET_JOB_DETAILS" }, (response) => {
                if (response && response.title) {
                    currentJob = response;
                    jobTitleStatus.innerText = "Target:\n" + response.title;
                    saveBtn.disabled = false;
                    generateBtn.disabled = false;
                }
            });
        }
    });

    saveBtn.addEventListener('click', async () => {
        statusDiv.innerText = "Saving to local database...";
        try {
            // In a live system: send to http://localhost:8000/api/v1/jobs/ingest
            setTimeout(() => {
                statusDiv.innerText = "✅ Saved Job to App Tracker!";
                statusDiv.className = "success";
            }, 800);
        } catch (e) {
            statusDiv.innerText = "❌ Error reaching FastAPI server.";
        }
    });

    generateBtn.addEventListener('click', () => {
        statusDiv.innerText = "Brainstorming with Open-Source Langchain...";
        setTimeout(() => {
            statusDiv.innerText = "✅ Proposal Drafted! Open mobile app to view.";
            statusDiv.className = "success";
        }, 1400);
    });
});
