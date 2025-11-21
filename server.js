// server.js
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = 10000;
const saltRounds = 10;

// Conectar ao DB
const db = new sqlite3.Database('./shadowrun.db', (err) => {
    if (err) {
        console.error("Erro ao conectar ao DB:", err.message);
        return;
    }
    console.log('Conectado ao shadowrun.db.');
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'sua-chave-secreta-muito-segura-aqui',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

app.use(express.static('public'));

// --- ROTAS DE AUTENTICAÇÃO ---

app.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Campos obrigatórios.' });

    bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) return res.status(500).json({ message: 'Erro interno.' });

        const sql = `INSERT INTO users (username, password) VALUES (?, ?)`;
        db.run(sql, [username, hash], function(err) {
            if (err) return res.status(409).json({ message: 'Usuário já existe.' });
            
            const user_id = this.lastID;
            db.run(`INSERT INTO characters (user_id, sheet_json) VALUES (?, ?)`, [user_id, '{}'], (err) => {
                res.status(201).json({ message: 'Registrado com sucesso!' });
            });
        });
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = `SELECT * FROM users WHERE username = ?`;
    db.get(sql, [username], (err, user) => {
        if (err || !user) return res.status(401).json({ message: 'Inválido.' });

        bcrypt.compare(password, user.password, (err, result) => {
            if (result) {
                req.session.userId = user.id;
                req.session.username = user.username;
                req.session.isAdmin = user.is_admin;
                res.status(200).json({ message: 'Login OK!' });
            } else {
                res.status(401).json({ message: 'Inválido.' });
            }
        });
    });
});

app.get('/logout', (req, res) => {
    req.session.destroy(() => res.redirect('/'));
});

// Middleware de Auth
function checkAuth(req, res, next) {
    if (req.session.userId) next();
    else res.status(401).json({ message: 'Não autorizado.' });
}

function checkAdmin(req, res, next) {
    if (req.session.isAdmin) next();
    else res.status(403).json({ message: 'Acesso negado.' });
}

// --- ROTA CORRIGIDA AQUI ---
app.get('/api/user', checkAuth, (req, res) => {
    // Retorna isAdmin corretamente
    res.status(200).json({ username: req.session.username, isAdmin: req.session.isAdmin });
});

// --- ROTAS DA FICHA ---

app.get('/api/sheet', checkAuth, (req, res) => {
    db.get(`SELECT sheet_json FROM characters WHERE user_id = ?`, [req.session.userId], (err, row) => {
        if (err || !row) return res.status(404).json({});
        res.status(200).json(JSON.parse(row.sheet_json || '{}'));
    });
});

app.post('/api/sheet', checkAuth, (req, res) => {
    const sheet_json = JSON.stringify(req.body);
    db.run(`INSERT OR REPLACE INTO characters (user_id, sheet_json) VALUES (?, ?)`, 
        [req.session.userId, sheet_json], (err) => {
        if (err) return res.status(500).json({ message: 'Erro ao salvar.' });
        res.status(200).json({ message: 'Salvo.' });
    });
});

app.get('/api/admin/all-sheets', checkAuth, checkAdmin, (req, res) => {
    const sql = `SELECT u.username, c.sheet_json FROM characters c JOIN users u ON c.user_id = u.id WHERE u.is_admin = 0`;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json([]);
        const sheets = rows.map(r => ({ username: r.username, sheet: JSON.parse(r.sheet_json || '{}') }));
        res.status(200).json(sheets);
    });
});

app.get('/api/admin/sheet/:username', checkAuth, checkAdmin, (req, res) => {
    const sql = `SELECT c.sheet_json FROM characters c JOIN users u ON c.user_id = u.id WHERE u.username = ?`;
    db.get(sql, [req.params.username], (err, row) => {
        if (err || !row) return res.status(404).json({});
        res.status(200).json(JSON.parse(row.sheet_json || '{}'));
    });
});

// --- NOVAS ROTAS PARA A NOVA TABELA (CAMPAIGN NOTES) ---

app.post('/api/notes', checkAuth, (req, res) => {
    const { title, content } = req.body;
    const user_id = req.session.userId;
    
    const sql = `INSERT INTO campaign_notes (user_id, title, content) VALUES (?, ?, ?)`;
    db.run(sql, [user_id, title, content], function(err) {
        if (err) return res.status(500).json({ message: err.message });
        res.status(201).json({ id: this.lastID, message: "Nota criada!" });
    });
});

app.get('/api/notes', checkAuth, (req, res) => {
    let sql = `SELECT n.*, u.username FROM campaign_notes n JOIN users u ON n.user_id = u.id ORDER BY created_at DESC`;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ message: err.message });
        res.status(200).json(rows);
    });
});

app.delete('/api/notes/:id', checkAuth, (req, res) => {
    const noteId = req.params.id;
    const userId = req.session.userId;
    const isAdmin = req.session.isAdmin;

    let sql = `DELETE FROM campaign_notes WHERE id = ? AND user_id = ?`;
    let params = [noteId, userId];

    if (isAdmin) {
        sql = `DELETE FROM campaign_notes WHERE id = ?`; 
        params = [noteId];
    }

    db.run(sql, params, function(err) {
        if (err) return res.status(500).json({ message: "Erro ao deletar." });
        if (this.changes === 0) return res.status(403).json({ message: "Não autorizado ou nota não existe." });
        res.status(200).json({ message: "Nota apagada." });
    });
});

// Iniciar
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
