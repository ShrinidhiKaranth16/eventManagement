const jwt = require('jsonwebtoken');

const users = new Map();
let autoId = 1;
const SALT_ROUNDS = 10;

function nextUserId() {
    return autoId++;
}

function findUserByEmail(email) {
    for (const u of users.values()) {
        if (u.email === email.toLowerCase()) return u;
    }
    return null;
}

function createToken(user) {
    return jwt.sign({ sub: user.id, email: user.email, role: user.role }, 'secret', { expiresIn: '2h' });
}

module.exports = {
    users,
    nextUserId,
    findUserByEmail,
    createToken,
    SALT_ROUNDS
};
