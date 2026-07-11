const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('server/db.json');
const middlewares = jsonServer.defaults();

server.use(jsonServer.bodyParser);
server.use(middlewares);

// Логин
server.post('/login', (req, res) => {
  const { email, password } = req.body;
  const users = require('./db.json').users;
  const user = users.find(u => u.email === email && u.password === password);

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
  const users = require('./db.json').users;

  if (users.find(u => u.email === email)) {
    res.status(400).json({ error: 'Пользователь с таким email уже существует' });
    return;
  }

  const newUser = {
    id: users.length + 1,
    email,
    password,
    role: 'user'
  };

  users.push(newUser);
  res.json({
    token: `fake-jwt-token-${newUser.id}-${Date.now()}`,
    user: { id: newUser.id, email: newUser.email, role: newUser.role }
  });
});

server.use(router);
server.listen(3000, () => {
  console.log('✅ JSON Server + Auth running on http://localhost:3000');
});