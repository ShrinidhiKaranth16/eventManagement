const express = require('express');
const register = require('./routes/register');
const login = require('./routes/login');
const events = require('./routes/event');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use('/register', register);
app.use('/login', login);
app.use('/events', events);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}

module.exports = app;



