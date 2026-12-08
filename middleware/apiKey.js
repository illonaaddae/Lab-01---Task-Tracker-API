const crypto = require('crypto');
const ApiError = require('../utils/ApiError');

/**
 * Requires a matching `x-api-key` header when the API_KEY env var is set.
 * When API_KEY is unset, requests pass through (local-only development).
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function apiKey(req, res, next) {
  const expected = process.env.API_KEY;
  if (!expected) {
    return next();
  }

  const provided = req.get('x-api-key') || '';
  const expectedHash = crypto.createHash('sha256').update(expected).digest();
  const providedHash = crypto.createHash('sha256').update(provided).digest();

  if (!crypto.timingSafeEqual(expectedHash, providedHash)) {
    return next(new ApiError(401, 'Invalid or missing API key'));
  }

  next();
}

module.exports = apiKey;
