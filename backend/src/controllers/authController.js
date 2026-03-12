const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { signToken } = require('../utils/jwt');

const safe = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already in use' });
  const u = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10), role: 'USER' });
  return res.json({ token: signToken(safe(u)), user: safe(u) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
  const u = await User.findOne({ email });
  if (!u) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, u.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  return res.json({ token: signToken(safe(u)), user: safe(u) });
};

exports.adminLogin = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) return res.status(401).json({ message: 'Invalid credentials' });
  const admin = { id: '507f1f77bcf86cd799439011', _id: '507f1f77bcf86cd799439011', name: 'Admin', email, role: 'ADMIN' };
  return res.json({ token: signToken(admin), user: admin });
};
