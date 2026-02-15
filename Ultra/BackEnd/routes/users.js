const express = require('express');
const { getUsers } = require('../data/users');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/profile', authMiddleware, (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    watchlist: user.watchlist || [],
    watched: user.watched || [],
    createdAt: user.createdAt
  });
});

router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, email } = req.body;
    const { getUsers, saveUsers } = require('../data/users');
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === req.userId);
    if (userIndex === -1) return res.status(404).json({ error: 'Usuário não encontrado' });

    if (name) users[userIndex].name = name;
    if (email) {
      const exists = users.find(u => u.email === email && u.id !== req.userId);
      if (exists) return res.status(409).json({ error: 'Email já em uso' });
      users[userIndex].email = email;
    }
    saveUsers(users);

    res.json({
      id: users[userIndex].id,
      name: users[userIndex].name,
      email: users[userIndex].email
    });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar perfil' });
  }
});

router.post('/watchlist/:contentId', authMiddleware, (req, res) => {
  const { getUsers, saveUsers } = require('../data/users');
  const users = getUsers();
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

  user.watchlist = user.watchlist || [];
  if (!user.watchlist.includes(req.params.contentId)) {
    user.watchlist.push(req.params.contentId);
    saveUsers(users);
  }
  res.json({ watchlist: user.watchlist });
});

router.delete('/watchlist/:contentId', authMiddleware, (req, res) => {
  const { getUsers, saveUsers } = require('../data/users');
  const users = getUsers();
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

  user.watchlist = (user.watchlist || []).filter(id => id !== req.params.contentId);
  saveUsers(users);
  res.json({ watchlist: user.watchlist });
});

module.exports = router;
