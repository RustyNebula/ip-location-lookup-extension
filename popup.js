// DOM elements
const hostnameEl = document.getElementById('hostname');
const ipAddressEl = document.getElementById('ip-address');
const locationInfoEl = document.getElementById('location-info');
const errorContainerEl = document.getElementById('error-container');
const errorMessageEl = document.getElementById('error-message');
const contentEl = document.getElementById('content');

// Main function to fetch and display IP and location information
async function main() {
  try {
    // Get the active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab || !tab.url) {
      showError('Unable to access the current tab');
      return;
    }

    const url = new URL(tab.url);
    const hostname = url.hostname;

    // Check for special URLs that can't be looked up
    const invalidProtocols = ['chrome:', 'chrome-extension:', 'about:', 'edge:', 'file:'];
    if (invalidProtocols.some(protocol => tab.url.startsWith(protocol))) {
      showInfo('Cannot lookup IP for internal browser pages');
      return;
    }

    // Check for localhost
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
      showInfo('This is your local machine (localhost)');
      hostnameEl.textContent = hostname;
      hostnameEl.classList.remove('loading');
      return;
    }

    // Check for IP addresses (skip DNS lookup)
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipRegex.test(hostname)) {
      hostnameEl.textContent = hostname;
      hostnameEl.classList.remove('loading');
      ipAddressEl.textContent = hostname;
      ipAddressEl.classList.remove('loading');

      // Fetch location for the IP
      await fetchLocationData(hostname);
      return;
    }

    // Display hostname immediately
    hostnameEl.textContent = hostname;
    hostnameEl.classList.remove('loading');

    // Fetch IP address
    const ipAddress = await fetchIPAddress(hostname);

    if (!ipAddress) {
      showError('Could not resolve IP address for this domain');
      return;
    }

    ipAddressEl.textContent = ipAddress;
    ipAddressEl.classList.remove('loading');

    // Fetch location data
    await fetchLocationData(ipAddress);

  } catch (error) {
    console.error('Error:', error);
    showError(`An error occurred: ${error.message}`);
  }
}

// Fetch IP address using Google DNS API
async function fetchIPAddress(hostname) {
  try {
    const response = await fetch(`https://dns.google/resolve?name=${hostname}&type=A`);

    if (!response.ok) {
      throw new Error(`DNS lookup failed: ${response.status}`);
    }

    const data = await response.json();

    // Check if we got any answers
    if (!data.Answer || data.Answer.length === 0) {
      throw new Error('No DNS records found');
    }

    // Find the first A record
    const aRecord = data.Answer.find(record => record.type === 1);

    if (!aRecord) {
      throw new Error('No A record found');
    }

    return aRecord.data;
  } catch (error) {
    console.error('DNS lookup error:', error);
    throw new Error('Failed to resolve IP address');
  }
}

// Fetch location and ISP data using ip-api.com
async function fetchLocationData(ipAddress) {
  try {
    const response = await fetch(`http://ip-api.com/json/${ipAddress}`);

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      throw new Error(`Location lookup failed: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === 'fail') {
      throw new Error(data.message || 'Location lookup failed');
    }

    // Display location data
    displayLocationData(data);
  } catch (error) {
    console.error('Location lookup error:', error);
    locationInfoEl.textContent = `Error: ${error.message}`;
    locationInfoEl.classList.remove('loading');
  }
}

// Display location data in a formatted way
function displayLocationData(data) {
  const locationParts = [];

  if (data.country) {
    locationParts.push(`🏳️ ${data.country}`);
  }

  if (data.city && data.regionName) {
    locationParts.push(`🏙️ ${data.city}, ${data.regionName}`);
  } else if (data.city) {
    locationParts.push(`🏙️ ${data.city}`);
  }

  if (data.isp) {
    locationParts.push(`🏢 ${data.isp}`);
  } else if (data.org) {
    locationParts.push(`🏢 ${data.org}`);
  }

  if (locationParts.length > 0) {
    locationInfoEl.innerHTML = `<div class="location-details">${locationParts.map(part =>
      `<div class="location-item">${part}</div>`
    ).join('')}</div>`;
  } else {
    locationInfoEl.textContent = 'Location data not available';
  }

  locationInfoEl.classList.remove('loading');
}

// Show error message
function showError(message) {
  contentEl.style.display = 'none';
  errorContainerEl.classList.remove('hidden');
  errorMessageEl.textContent = message;
}

// Show info message for special cases
function showInfo(message) {
  contentEl.innerHTML = `<div class="info-message">${message}</div>`;
}

// Run main function when popup opens
document.addEventListener('DOMContentLoaded', main);
