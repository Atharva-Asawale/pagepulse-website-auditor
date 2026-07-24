/**
 * Validates and normalizes user input URLs strictly.
 * Ensures URL format is valid and protocol is http or https.
 */
function validateUrl(inputUrl) {
  if (!inputUrl || typeof inputUrl !== 'string') {
    return { valid: false, error: 'URL is required and must be a string' };
  }

  const trimmed = inputUrl.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'URL cannot be empty' };
  }

  // Auto-prefix protocol if missing for better user experience
  let formattedUrl = trimmed;
  if (!/^https?:\/\//i.test(formattedUrl)) {
    formattedUrl = `https://${formattedUrl}`;
  }

  try {
    const parsed = new URL(formattedUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, error: 'Only HTTP and HTTPS protocols are supported' };
    }

    if (!parsed.hostname || parsed.hostname.length < 3 || !parsed.hostname.includes('.')) {
      return { valid: false, error: 'Invalid domain name in URL' };
    }

    return { valid: true, normalizedUrl: parsed.toString(), hostname: parsed.hostname };
  } catch (err) {
    return { valid: false, error: 'Invalid URL format. Example: https://example.com' };
  }
}

module.exports = { validateUrl };
