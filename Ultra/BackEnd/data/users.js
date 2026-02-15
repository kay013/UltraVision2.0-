const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'users.json');

function getUsers() {
  try {
    const data = fs.readFileSync(FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
}

module.exports = { getUsers, saveUsers };
