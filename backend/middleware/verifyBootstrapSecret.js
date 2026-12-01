import crypto from 'node:crypto';

export const verifyBootstrapSecret = (req, res, next) => {
  // 1. Check whether bootstrap is enabled
  if (process.env.BOOTSTRAP_ENABLED !== 'true') {
    return res.status(403).json({
      success: false,
      message: 'Initial admin creation is disabled.',
    });
  }

  // 2. Read configured and supplied secrets
  const configuredSecret = process.env.BOOTSTRAP_SECRET;
  const providedSecret = req.get('x-bootstrap-secret');

  // 3. Check whether secrets are available
  if (!configuredSecret || !providedSecret) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized.',
    });
  }

  const expected = Buffer.from(configuredSecret);
  const received = Buffer.from(providedSecret);

  // 4. Compare secrets
  if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized.',
    });
  }

  // 5. Continue to controller
  next();
};
