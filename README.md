# IP & Location Lookup Chrome Extension

A lightweight Chrome extension that displays the IP address, geographic location, and ISP information for any website you visit.

## Features

- **Quick IP Lookup**: Instantly resolve the IP address of any website
- **Location Information**: View country, city, and region data
- **ISP Details**: See the Internet Service Provider and organization
- **Progressive Loading**: Data appears as it becomes available
- **Error Handling**: Gracefully handles special URLs (localhost, chrome://, file://)
- **Clean UI**: Modern, intuitive popup interface
- **Privacy-Focused**: No data collection, all lookups happen in real-time

## Screenshots

The extension displays information in a clean popup:
- 🌐 Domain name
- 📍 IP address
- 📊 Location & network details (country, city, ISP)

## Installation

### From Source

1. **Clone this repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ip-location-lookup-extension.git
   cd ip-location-lookup-extension
   ```

2. **Load the extension in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top-right corner)
   - Click **Load unpacked**
   - Select the cloned repository folder
   - The extension icon should appear in your toolbar

3. **Pin the extension** (optional):
   - Click the puzzle icon (🧩) in Chrome's toolbar
   - Find "IP & Location Lookup" and click the pin icon

## Usage

1. Navigate to any website (e.g., google.com, github.com)
2. Click the extension icon in your toolbar
3. View the IP address and location information in the popup

### Supported Sites

- ✅ Regular websites (HTTP/HTTPS)
- ✅ Subdomains
- ✅ IP addresses (shows location directly)
- ℹ️ Localhost (shows info message)
- ℹ️ Internal browser pages (shows info message)

## How It Works

The extension uses two free APIs to gather information:

1. **Google DNS API** (`dns.google`): Resolves domain names to IP addresses using DNS-over-HTTPS
2. **ip-api.com**: Provides geolocation and ISP data for IP addresses (free tier: 45 requests/minute)

### Data Flow

```
User clicks extension → Get current tab URL → Extract hostname
                              ↓
                     Resolve IP via Google DNS API
                              ↓
                     Fetch location via ip-api.com
                              ↓
                     Display all information in popup
```

## Technology Stack

- **Manifest Version**: V3 (latest Chrome extension standard)
- **Languages**: HTML, CSS, JavaScript (vanilla)
- **APIs**: Google DNS-over-HTTPS, ip-api.com
- **Permissions**:
  - `activeTab`: Access current tab URL
  - `host_permissions`: API access for DNS and geolocation lookups

## Privacy

- No user data is collected or stored
- No analytics or tracking
- All API requests are made in real-time when you click the extension
- No background processes or persistent connections

## Development

### Project Structure

```
chrome-extension-exp/
├── manifest.json          # Extension configuration
├── popup.html             # Popup UI structure
├── popup.css              # Popup styling
├── popup.js               # Core functionality
├── icons/                 # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # This file
```

### Making Changes

1. Edit the files as needed
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

## Limitations

- **Rate Limits**: ip-api.com has a free tier limit of 45 requests per minute
- **API Dependency**: Requires internet connection for IP and location lookups
- **IPv4 Only**: Currently only supports IPv4 addresses (A records)

## Future Enhancements

Potential features for future versions:
- IPv6 support (AAAA records)
- Click-to-copy IP address
- Results caching to reduce API calls
- Dark mode support
- History of recently looked up domains
- WHOIS data integration
- Mini-map view for location

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

MIT License - see [LICENSE](LICENSE) file for details

## Acknowledgments

- Google DNS-over-HTTPS API for DNS resolution
- ip-api.com for geolocation data

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/YOUR_USERNAME/ip-location-lookup-extension/issues) on GitHub.

---

**Note**: Remember to replace `YOUR_USERNAME` with your actual GitHub username in the URLs above.
