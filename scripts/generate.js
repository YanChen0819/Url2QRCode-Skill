#!/usr/bin/env node
/**
 * URL to QR Code Generator
 * 
 * Usage: node generate.js <url> [output.png]
 * 
 * Environment variables:
 *   QR_SIZE  - Width in pixels (default: 300)
 *   QR_DARK  - Dark color hex (default: #000000)
 *   QR_LIGHT - Light color hex (default: #ffffff)
 */

const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

// URL validation regex
const URL_REGEX = /^(https?|ftp):\/\/[^\s]+$/i;

async function generateQRCode(url, outputPath) {
  // Validate URL
  if (!url) {
    console.error('Error: URL is required');
    console.error('Usage: node generate.js <url> [output.png]');
    process.exit(1);
  }

  if (!URL_REGEX.test(url)) {
    console.error('Error: Invalid URL format');
    console.error('URL must start with http://, https://, or ftp:// and contain no spaces');
    process.exit(1);
  }

  // Configuration from environment variables
  const size = parseInt(process.env.QR_SIZE) || 300;
  const darkColor = process.env.QR_DARK || '#000000';
  const lightColor = process.env.QR_LIGHT || '#ffffff';

  // Default output path
  const output = outputPath || 'qrcode.png';
  const fullPath = path.resolve(output);

  // Ensure output directory exists
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  try {
    await QRCode.toFile(fullPath, url, {
      width: size,
      color: {
        dark: darkColor,
        light: lightColor
      },
      errorCorrectionLevel: 'M'
    });

    console.log(`QR code generated successfully!`);
    console.log(`URL: ${url}`);
    console.log(`Output: ${fullPath}`);
    console.log(`Size: ${size}x${size} pixels`);
    
    return fullPath;
  } catch (error) {
    console.error('Error generating QR code:', error.message);
    process.exit(1);
  }
}

// CLI execution
const url = process.argv[2];
const outputPath = process.argv[3];

generateQRCode(url, outputPath);
