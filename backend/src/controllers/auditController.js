const { validateUrl } = require('../validators/urlValidator');
const { auditUrl } = require('../services/auditService');

/**
 * Controller for handling POST /api/audit requests.
 * Guaranteed to never crash and always return structured JSON responses.
 */
async function handleAudit(req, res) {
  try {
    const { url } = req.body || {};

    // Validate Input URL
    const validationResult = validateUrl(url);
    if (!validationResult.valid) {
      return res.status(400).json({
        success: false,
        message: validationResult.error
      });
    }

    const { normalizedUrl, hostname } = validationResult;

    // Execute Audit Service
    const auditResult = await auditUrl(normalizedUrl, hostname);

    return res.status(200).json({
      success: true,
      data: auditResult
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.userMessage || error.message || 'An unexpected internal error occurred while auditing the URL.';

    return res.status(statusCode).json({
      success: false,
      message
    });
  }
}

module.exports = { handleAudit };
