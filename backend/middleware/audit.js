import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple audit logging middleware
const auditLog = (req, res, next) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    user: req.user ? req.user._id : 'anonymous',
    ip: req.ip,
  };

  const logFile = path.join(__dirname, '../logs/audit.log');
  fs.appendFile(logFile, JSON.stringify(logEntry) + '\n', (err) => {
    if (err) console.error('Audit log error:', err);
  });

  next();
};

export { auditLog };