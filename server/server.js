import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const jsonServer = require('json-server');

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(resolve(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

server.use(jsonServer.bodyParser);
server.use(middlewares);

// Логин
server.post('/login', (req, res) => {
  const { email, password } = req.body;
  const dbPath = resolve(__dirname, 'db.json');
  const db = JSON.parse(readFileSync(dbPath, 'utf-8'));
  const user = db.users.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({
      token: `fake-jwt-token-${user.id}-${Date.now()}`,
      user: { id: user.id, email: user.email, role: user.role }
    });
  } else {
    res.status(401).json({ error: 'Неверный email или пароль' });
  }
});

// Регистрация
server.post('/register', (req, res) => {
  const { email, password } = req.body;
  const dbPath = resolve(__dirname, 'db.json');
  const db = JSON.parse(readFileSync(dbPath, 'utf-8'));

  if (db.users.find(u => u.email === email)) {
    res.status(400).json({ error: 'Пользователь с таким email уже существует' });
    return;
  }

  const newUser = {
    id: db.users.length + 1,
    email,
    password,
    role: 'user'
  };

  db.users.push(newUser);
  writeFileSync(dbPath, JSON.stringify(db, null, 2));

  res.json({
    token: `fake-jwt-token-${newUser.id}-${Date.now()}`,
    user: { id: newUser.id, email: newUser.email, role: newUser.role }
  });
});

server.use(router);
server.listen(3000, () => {
  console.log('✅ JSON Server + Auth running on http://localhost:3000');
});