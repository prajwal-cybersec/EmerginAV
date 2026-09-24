import jwt from 'jsonwebtoken';

// Called after successful Google login — issues a JWT and redirects to frontend
export function googleCallback(req, res) {
  const token = jwt.sign(
    { userId: req.user._id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(`${clientUrl}/auth/success?token=${token}`);
}

// Returns the currently logged-in user's info (used by frontend to check auth state)
export function getCurrentUser(req, res) {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json({ user: req.user });
}

export function logout(req, res) {
  req.logout(() => {
    res.json({ message: 'Logged out successfully' });
  });
}