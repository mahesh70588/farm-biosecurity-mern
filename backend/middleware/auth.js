const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret_mini_project_123';

module.exports = function(req, res, next){
  const token = req.header('x-auth-token') || req.body.token;
  if(!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (e) {
    return res.status(401).json({ msg: 'Token is not valid' });
  }
}
