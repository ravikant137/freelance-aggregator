// This script runs securely inside Upwork and LinkedIn job pages
function extractJobData() {
    const url = window.location.href;
    let title = "";
    let description = "";

    if (url.includes("upwork.com")) {
        // Look for common Upwork job title tags
        const titleEl = document.querySelector('h1[class*="job-title"]');
        title = titleEl ? titleEl.innerText : document.title;
        
        const descEl = document.querySelector('div[class*="job-description"]');
        description = descEl ? descEl.innerText : "Could not extract description.";
    } 
    else if (url.includes("linkedin.com/jobs")) {
        // Look for common LinkedIn job title tags
        const titleEl = document.querySelector('.jobs-unified-top-card__title, h1');
        title = titleEl ? titleEl.innerText : document.title;
        
        const descEl = document.querySelector('.jobs-description__content');
        description = descEl ? descEl.innerText : "Could not extract description.";
    }

    return { 
        title, 
        description, 
        url, 
        source_platform: url.includes("upwork") ? "UPWORK" : "LINKEDIN" 
    };
}

// Listen for the Popup UI asking for current page job data
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "GET_JOB_DETAILS") {
        const data = extractJobData();
        sendResponse(data);
    }
});
