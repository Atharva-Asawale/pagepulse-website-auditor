const axios = require('axios');
const { parseHtml } = require('../utils/htmlParser');
const { calculateSeoScore } = require('../utils/seoCalculator');

/**
 * Audit Service executes HTTP fetch requests using Axios and returns parsed audit results.
 * Handles timeouts, DNS failures, HTTP error status codes, non-HTML responses, and redirect loops.
 */
async function auditUrl(validatedUrl, hostname) {
  const startTime = Date.now();

  const axiosConfig = {
    timeout: 10000, // 10s strict timeout
    maxRedirects: 5,
    headers: {
      'User-Agent': 'PagePulseBot/1.0 (+https://pagepulse.app; Web Site Auditor)',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5'
    },
    validateStatus: () => true // Allow status codes outside 2xx for audit report
  };

  let response;
  try {
    response = await axios.get(validatedUrl, axiosConfig);
  } catch (error) {
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      throw { statusCode: 504, userMessage: 'Request timed out after 10 seconds. Target server took too long to respond.' };
    }
    if (error.code === 'ENOTFOUND' || error.code === 'EAI_AGAIN') {
      throw { statusCode: 404, userMessage: `DNS resolution failed for hostname "${hostname}". Check domain spelling or server availability.` };
    }
    if (error.code === 'ECONNREFUSED') {
      throw { statusCode: 502, userMessage: 'Connection refused by target web server.' };
    }
    if (error.code === 'ERR_TOO_MANY_REDIRECTS') {
      throw { statusCode: 508, userMessage: 'Target URL resulted in excessive redirect loops.' };
    }
    throw { statusCode: 500, userMessage: `Failed to fetch target URL: ${error.message}` };
  }

  const responseTime = Date.now() - startTime;
  const httpStatus = response.status;
  const contentType = response.headers['content-type'] || 'unknown';

  // Verify non-HTML content types
  const isHtmlContentType = contentType.toLowerCase().includes('text/html') || contentType.toLowerCase().includes('application/xhtml+xml');

  if (!isHtmlContentType && httpStatus >= 200 && httpStatus < 300) {
    throw {
      statusCode: 415,
      userMessage: `Target URL returned non-HTML content type (${contentType}). PagePulse audits website HTML pages.`
    };
  }

  const htmlData = typeof response.data === 'string' ? response.data : '';
  const parsedData = parseHtml(htmlData, validatedUrl);

  const { seoScore, seoGrade, recommendations } = calculateSeoScore({
    title: parsedData.title,
    metaDescription: parsedData.metaDescription,
    h1Count: parsedData.h1Count,
    missingAltImages: parsedData.missingAltImages,
    totalImages: parsedData.totalImages,
    wordCount: parsedData.wordCount
  });

  return {
    url: validatedUrl,
    hostname,
    scannedAt: new Date().toISOString(),
    httpStatus,
    responseTime,
    contentType,
    title: parsedData.title,
    metaDescription: parsedData.metaDescription,
    h1Count: parsedData.h1Count,
    missingAltImages: parsedData.missingAltImages,
    wordCount: parsedData.wordCount,
    characterCount: parsedData.characterCount,
    favicon: parsedData.favicon,
    seoScore,
    seoGrade,
    recommendations
  };
}

module.exports = { auditUrl };
