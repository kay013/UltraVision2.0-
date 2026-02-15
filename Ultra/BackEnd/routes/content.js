const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { getContent, saveContent } = require('../data/content');

const router = express.Router();

const uploadsDir = path.join(__dirname, '../uploads');
const imagesDir = path.join(uploadsDir, 'images');
const videosDir = path.join(uploadsDir, 'videos');

[uploadsDir, imagesDir, videosDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const storageImages = multer.diskStorage({
  destination: (req, file, cb) => cb(null, imagesDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s/g, '_'))
});
const storageVideos = multer.diskStorage({
  destination: (req, file, cb) => cb(null, videosDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s/g, '_'))
});

const uploadImage = multer({ storage: storageImages });
const uploadVideo = multer({ storage: storageVideos });

router.get('/', (req, res) => {
  const { genre, type, search } = req.query;
  let content = getContent();

  if (genre) content = content.filter(c => (c.genre || '').toLowerCase().includes(genre.toLowerCase()));
  if (type) content = content.filter(c => c.type === type);
  if (search) {
    const q = search.toLowerCase();
    content = content.filter(c =>
      (c.title || '').toLowerCase().includes(q) ||
      (c.description || '').toLowerCase().includes(q) ||
      (c.director || '').toLowerCase().includes(q) ||
      (c.cast || []).some(a => a.toLowerCase().includes(q))
    );
  }

  res.json(content);
});

router.get('/:id', (req, res) => {
  const content = getContent();
  const item = content.find(c => c.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Conteúdo não encontrado' });
  res.json(item);
});

router.post('/', (req, res) => {
  const items = getContent();
  const body = req.body;
  const id = String(Date.now());
  const newItem = {
    id,
    title: body.title || 'Sem título',
    year: body.year || new Date().getFullYear(),
    cast: Array.isArray(body.cast) ? body.cast : (body.cast ? body.cast.split(',').map(s => s.trim()) : []),
    director: body.director || '',
    genre: body.genre || '',
    type: body.type || 'movie',
    duration: body.duration || '',
    seasons: body.seasons ? parseInt(body.seasons) : undefined,
    description: body.description || '',
    image: body.image || '',
    trailerUrl: body.trailerUrl || '',
    videoUrl: body.videoUrl || ''
  };
  items.push(newItem);
  saveContent(items);
  res.status(201).json(newItem);
});

router.put('/:id', (req, res) => {
  const items = getContent();
  const idx = items.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Conteúdo não encontrado' });
  const body = req.body;
  items[idx] = {
    ...items[idx],
    title: body.title ?? items[idx].title,
    year: body.year ?? items[idx].year,
    cast: body.cast !== undefined ? (Array.isArray(body.cast) ? body.cast : body.cast.split(',').map(s => s.trim())) : items[idx].cast,
    director: body.director ?? items[idx].director,
    genre: body.genre ?? items[idx].genre,
    type: body.type ?? items[idx].type,
    duration: body.duration ?? items[idx].duration,
    seasons: body.seasons !== undefined ? parseInt(body.seasons) : items[idx].seasons,
    description: body.description ?? items[idx].description,
    image: body.image ?? items[idx].image,
    trailerUrl: body.trailerUrl ?? items[idx].trailerUrl,
    videoUrl: body.videoUrl ?? items[idx].videoUrl
  };
  saveContent(items);
  res.json(items[idx]);
});

router.delete('/:id', (req, res) => {
  const items = getContent();
  const filtered = items.filter(c => c.id !== req.params.id);
  if (filtered.length === items.length) return res.status(404).json({ error: 'Conteúdo não encontrado' });
  saveContent(filtered);
  res.json({ message: 'Removido' });
});

router.post('/:id/upload-image', uploadImage.single('image'), (req, res) => {
  const items = getContent();
  const item = items.find(c => c.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Conteúdo não encontrado' });
  if (!req.file) return res.status(400).json({ error: 'Nenhuma imagem enviada' });
  const url = `/uploads/images/${req.file.filename}`;
  item.image = url;
  saveContent(items);
  res.json({ image: url });
});

router.post('/:id/upload-video', uploadVideo.single('video'), (req, res) => {
  const items = getContent();
  const item = items.find(c => c.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Conteúdo não encontrado' });
  if (!req.file) return res.status(400).json({ error: 'Nenhum vídeo enviado' });
  const url = `/uploads/videos/${req.file.filename}`;
  item.videoUrl = url;
  saveContent(items);
  res.json({ videoUrl: url });
});

module.exports = router;
