/**
 * Calculates a deterministic SEO score (0-100) and produces actionable, professional recommendations.
 * 
 * Point breakdown:
 * - Title exists: 20 points
 * - Meta description exists: 20 points
 * - Exactly one H1 tag: 20 points (0 H1s or >1 H1 gives 0 or partial points)
 * - Image ALT coverage: 20 points (proportional to % of images with ALT)
 * - Word Count > 300: 20 points
 */
function calculateSeoScore({ title, metaDescription, h1Count, missingAltImages, totalImages, wordCount }) {
  let score = 0;
  const recommendations = [];

  // 1. Title Check (20 points)
  if (title && title.length > 0) {
    score += 20;
    if (title.length < 10 || title.length > 60) {
      recommendations.push(
        `Page title length (${title.length} characters) is non-optimal. Aim for between 10 and 60 characters for best display in search results.`
      );
    }
  } else {
    recommendations.push(
      'Page title is missing. Search engines rely on title tags to understand the primary topic of the page.'
    );
  }

  // 2. Meta Description Check (20 points)
  if (metaDescription && metaDescription.length > 0) {
    score += 20;
    if (metaDescription.length < 50 || metaDescription.length > 160) {
      recommendations.push(
        `Meta description length (${metaDescription.length} characters) is non-optimal. Recommended length is between 50 and 160 characters.`
      );
    }
  } else {
    recommendations.push(
      'Meta description is missing. Search engines use this snippet in search results to drive user click-through rates.'
    );
  }

  // 3. Heading Structure Check (20 points)
  if (h1Count === 1) {
    score += 20;
  } else if (h1Count === 0) {
    recommendations.push(
      'H1 heading is missing. Every web page should have exactly one primary <h1> heading for semantic structure.'
    );
  } else {
    // Multiple H1s (give partial 10 points)
    score += 10;
    recommendations.push(
      `Found ${h1Count} <h1> headings. It is recommended to use exactly one <h1> heading per page for clear document hierarchy.`
    );
  }

  // 4. Image ALT Coverage Check (20 points)
  if (totalImages === 0) {
    score += 20; // No image issues
  } else {
    const imagesWithAlt = totalImages - missingAltImages;
    const altCoverageRatio = imagesWithAlt / totalImages;
    score += Math.round(altCoverageRatio * 20);

    if (missingAltImages > 0) {
      recommendations.push(
        `${missingAltImages} of ${totalImages} image(s) missing ALT attributes. Adding ALT text improves web accessibility and image SEO search rankings.`
      );
    }
  }

  // 5. Content Length Check (20 points)
  if (wordCount > 300) {
    score += 20;
  } else {
    const wordPoints = Math.round((wordCount / 300) * 20);
    score += wordPoints;
    recommendations.push(
      `Content length is relatively short (${wordCount} words). Pages with over 300 words typically rank higher and provide better context to search engines.`
    );
  }

  // Ensure score stays bounded [0, 100]
  const finalScore = Math.min(100, Math.max(0, score));

  // Determine SEO Grade
  let seoGrade = 'Needs Improvement';
  if (finalScore >= 90) {
    seoGrade = 'Excellent';
  } else if (finalScore >= 70) {
    seoGrade = 'Good';
  }

  return {
    seoScore: finalScore,
    seoGrade,
    recommendations
  };
}

module.exports = { calculateSeoScore };
