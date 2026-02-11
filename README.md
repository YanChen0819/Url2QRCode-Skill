# URL to QR Code Skill

A Clawdbot skill for generating QR codes from URLs.

## Installation

```bash
npm install
```

## Usage

### As a Clawdbot Skill
The skill will be automatically triggered when you ask Clawdbot to generate a QR code from a URL.

### Command Line
```bash
node scripts/generate.js "https://example.com" output.png
```

### Environment Variables
- `QR_SIZE` - QR code width in pixels (default: 300)
- `QR_DARK` - Dark color in hex (default: #000000)
- `QR_LIGHT` - Light color in hex (default: #ffffff)

## Examples

```bash
# Basic usage
node scripts/generate.js "https://github.com"

# Custom output file
node scripts/generate.js "https://github.com" my-qr.png

# Custom size
QR_SIZE=500 node scripts/generate.js "https://github.com" large.png

# Custom colors (inverted)
QR_DARK=#ffffff QR_LIGHT=#000000 node scripts/generate.js "https://github.com" inverted.png
```

## Credits

Inspired by [0xelsherif/URL-QR-Code-Generator](https://github.com/0xelsherif/URL-QR-Code-Generator)

## License

MIT
