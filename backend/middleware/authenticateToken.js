import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  // 1. Read Authorization header.
  const authHeader = req.headers.authorization;

  // 2. Check whether Bearer token exists.
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in.',
    });
  }

  // 3. Extract token.
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token is missing.',
    });
  }

  // 4. Verify JWT.
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      issuer: process.env.JWT_ISSUER,
      audience: process.env.JWT_AUDIENCE,
    });

    // 5. Attach authenticated user information.
    req.user = {
      id: decoded.sub,
      role: decoded.role,
    };

    // 6. Continue to the next middleware/controller.
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Access token expired. Please log in again.',
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Invalid access token.',
    });
  }
};
