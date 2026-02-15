const express = require('express');
const { getSubscriptions, saveSubscriptions } = require('../data/subscriptions');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(getSubscriptions());
});

router.post('/', (req, res) => {
  const plans = getSubscriptions();
  const body = req.body;
  const id = body.id || 'plan_' + Date.now();
  plans.push({
    id,
    name: body.name || 'Plano',
    price: parseFloat(body.price) || 0,
    quality: body.quality || 'HD',
    screens: parseInt(body.screens) || 1
  });
  saveSubscriptions(plans);
  res.status(201).json(plans[plans.length - 1]);
});

module.exports = router;
