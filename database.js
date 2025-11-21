// database.js
// Rode este arquivo para atualizar o banco de dados: node database.js

const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./shadowrun.db', (err) => {
    if (err) {
        console.error(err.message);
        throw err;
    }
    console.log('Conectado ao banco de dados shadowrun.db.');
});

// A estrutura agora é aninhada para garantir que os comandos rodem na ordem correta
// antes de fechar o banco.

db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
)`, (err) => {
    if (err) {
        console.error("Erro ao verificar tabela 'users'", err.message);
        db.close(); // Fecha se houver erro
        return;
    }
    console.log("Tabela 'users' verificada.");

    // 1. Tenta adicionar a coluna 'is_admin'
    db.run(`ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0`, (alterErr) => {
        if (alterErr && alterErr.message.includes('duplicate column')) {
            console.log("Coluna 'is_admin' já existe.");
        } else if (alterErr) {
            console.error("Erro ao adicionar coluna 'is_admin':", alterErr.message);
        } else {
            console.log("Coluna 'is_admin' adicionada com sucesso.");
        }

        // 2. Garante que a tabela 'characters' existe (COM A CORREÇÃO 'UNIQUE')
        db.run(`CREATE TABLE IF NOT EXISTS characters (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL UNIQUE,
            sheet_json TEXT,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )`, (charErr) => {
            if (charErr) {
                console.error("Erro ao criar tabela 'characters'", charErr.message);
            } else {
                console.log("Tabela 'characters' pronta (com user_id UNIQUE).");
            }

            // 3. Fecha o banco de dados SÓ DEPOIS de tudo
            db.close((closeErr) => {
                if (closeErr) {
                    return console.error(closeErr.message);
                }
                console.log('Banco de dados verificado/atualizado e conexão fechada.');
            });
        });
    });
});
