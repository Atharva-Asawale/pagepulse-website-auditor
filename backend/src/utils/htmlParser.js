const cheerio = require('cheerio');

/**
 * Parses raw HTML string using Cheerio and extracts DOM statistics and metadata.
 */
function parseHtml(htmlContent, pageUrl) {
  if (!htmlContent || typeof htmlContent !== 'string') {
    return {
      title: 'No Title',
      metaDescription: '',
      h1Count: 0,
      missingAltImages: 0,
      totalImages: 0,
      wordCount: 0,
      characterCount: 0,
      favicon: null
    };
  }

  const $ = cheerio.load(htmlContent);

  // Extract Title
  let title = $('title').first().text().trim();
  if (!title) {
    title = $('meta[property="og:title"]').attr('content')?.trim() || '';
  }

  // Extract Meta Description
  let metaDescription = $('meta[name="description"]').attr('content')?.trim() || '';
  if (!metaDescription) {
    metaDescription = $('meta[property="og:description"]').attr('content')?.trim() || '';
  }

  // Count H1 Elements
  const h1Count = $('h1').length;

  // Process Images & Missing ALT text
  const images = $('img');
  const totalImages = images.length;
  let missingAltImages = 0;

  images.each((_, el) => {
    const alt = $(el).attr('alt');
    if (alt === undefined || alt === null || alt.trim() === '') {
      missingAltImages++;
    }
  });

  // Calculate Text & Word Count (excluding script, style, and comments)
  $('script, style, noscript, svg, header, footer, nav').remove();
  const visibleText = $('body').text().replace(/\s+/g, ' ').trim();

  const characterCount = visibleText.length;
  const wordCount = visibleText ? visibleText.split(/\s+/).filter(Boolean).length : 0;

  // Favicon Resolution
  let favicon = $('link[rel*="icon"]').first().attr('href');
  if (favicon) {
    try {
      favicon = new URL(favicon, pageUrl).toString();
    } catch {
      favicon = null;
    }
  } else {
    try {
      const parsed = new URL(pageUrl);
      favicon = `${parsed.protocol}//${parsed.hostname}/favicon.ico`;
    } catch {
      favicon = null;
    }
  }

  return {
    title,
    metaDescription,
    h1Count,
    missingAltImages,
    totalImages,
    wordCount,
    characterCount,
    favicon
  };
}

module.exports = { parseHtml };
