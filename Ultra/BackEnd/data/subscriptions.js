const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'subscriptions.json');

const defaultPlans = [
  { id: 'basic', name: 'Básico', price: 19.90, quality: 'HD', screens: 1 },
  { id: 'standard', name: 'Padrão', price: 29.90, quality: 'Full HD', screens: 2 },
  { id: 'premium', name: 'Premium', price: 39.90, quality: '4K', screens: 4 }
];

function getSubscriptions() {
  try {
    const data = fs.readFileSync(FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    fs.writeFileSync(FILE, JSON.stringify(defaultPlans, null, 2));
    return defaultPlans;
  }
}

function saveSubscriptions(plans) {
  fs.writeFileSync(FILE, JSON.stringify(plans, null, 2));
}

module.exports = { getSubscriptions, saveSubscriptions };
