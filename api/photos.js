import { list } from '@vercel/blob';

export default async function handler(req, res) {
  try {
    const { blobs } = await list({ prefix: 'photos/', limit: 1000 });
    blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      items: blobs.map((b) => ({ url: b.url, video: /\.(mp4|mov|m4v|webm|3gp)$/i.test(b.pathname) })),
    });
  } catch (e) {
    res.status(500).json({ items: [] });
  }
}
