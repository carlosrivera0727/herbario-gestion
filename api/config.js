module.exports = (req, res) => {
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !publishableKey) {
    res.status(503).json({ error: 'Configura SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY en Vercel.' });
    return;
  }
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ url, publishableKey });
};
