// import initSqlJs, { type Database, type SqlValue } from "sql.js";

// // Banco SQLite em memória (sql.js). Dados 100% fictícios e descartáveis.
// type G = typeof globalThis & { __labDb?: Promise<Database> };
// const g = globalThis as G;

// async function create(): Promise<Database> {
//   const SQL = await initSqlJs();
//   const db = new SQL.Database();
//   db.run(`
//     CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT, role TEXT);
//     CREATE TABLE documents (id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT, content TEXT);
//   `);

//   // FALHA 6 (senha mal tratada): senhas guardadas em texto puro.
//   const users: [number, string, string, string][] = [
//     [1, "admin", "admin-demo-pass", "admin"],
//     [2, "alice", "alice123", "user"],
//     [3, "bob", "bob12345", "user"],
//   ];
//   for (const [id, username, password, role] of users) {
//     db.run("INSERT INTO users VALUES (?, ?, ?, ?)", [id, username, password, role]);
//   }

//   db.run("INSERT INTO documents VALUES (1, 1, 'Relatório interno', 'Conteúdo fictício do admin')");
//   db.run("INSERT INTO documents VALUES (2, 2, 'Contrato da Alice', 'Conteúdo fictício da Alice')");
//   db.run("INSERT INTO documents VALUES (3, 3, 'Extrato do Bob', 'Conteúdo fictício do Bob')");
//   return db;
// }

// export function getDb(): Promise<Database> {
//   if (!g.__labDb) g.__labDb = create();
//   return g.__labDb;
// }

// export function resetDb(): void {
//   delete g.__labDb;
// }

// export type Row = Record<string, SqlValue>;

// export function queryAll(db: Database, sql: string, params: SqlValue[] = []): Row[] {
//   const stmt = db.prepare(sql);
//   try {
//     stmt.bind(params);
//     const rows: Row[] = [];
//     while (stmt.step()) rows.push(stmt.getAsObject());
//     return rows;
//   } finally {
//     stmt.free();
//   }
// }

import bcrypt from "bcryptjs";
import initSqlJs, { type Database, type SqlValue } from "sql.js";

// Banco SQLite em memória (sql.js). Dados 100% fictícios e descartáveis.
type G = typeof globalThis & { __labDb?: Promise<Database> };
const g = globalThis as G;

async function create(): Promise<Database> {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.run(`
    CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT, role TEXT);
    CREATE TABLE documents (id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT, content TEXT);
  `);

  // FALHA 6 (senha mal tratada): senhas guardadas em texto puro.
  const users: [number, string, string, string][] = [
    [1, "admin", "admin-demo-pass", "admin"],
    [2, "alice", "alice123", "user"],
    [3, "bob", "bob12345", "user"],
  ];
  for (const [id, username, password, role] of users) {
    const passwordHash = await bcrypt.hash(password, 10);

    db.run("INSERT INTO users VALUES (?, ?, ?, ?)", [
      id,
      username,
      passwordHash,
      role,
    ]);
  }

  db.run(
    "INSERT INTO documents VALUES (1, 1, 'Relatório interno', 'Conteúdo fictício do admin')",
  );
  db.run(
    "INSERT INTO documents VALUES (2, 2, 'Contrato da Alice', 'Conteúdo fictício da Alice')",
  );
  db.run(
    "INSERT INTO documents VALUES (3, 3, 'Extrato do Bob', 'Conteúdo fictício do Bob')",
  );
  return db;
}

export function getDb(): Promise<Database> {
  if (!g.__labDb) g.__labDb = create();
  return g.__labDb;
}

export function resetDb(): void {
  delete g.__labDb;
}

export type Row = Record<string, SqlValue>;

export function queryAll(
  db: Database,
  sql: string,
  params: SqlValue[] = [],
): Row[] {
  const stmt = db.prepare(sql);
  try {
    stmt.bind(params);
    const rows: Row[] = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    return rows;
  } finally {
    stmt.free();
  }
}
