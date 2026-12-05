// import { randomUUID } from "node:crypto";

// export type Session = { userId: number; username: string; role: string; createdAt: number };

// type G = typeof globalThis & { __labSessions?: Map<string, Session> };
// const g = globalThis as G;
// const sessions = (g.__labSessions ??= new Map<string, Session>());

// export function createSession(user: { id: number; username: string; role: string }): string {
//   const token = randomUUID();
//   sessions.set(token, {
//     userId: user.id,
//     username: user.username,
//     role: user.role,
//     createdAt: Date.now(),
//   });
//   return token;
// }

// // FALHA 4 (sessão sem expiração): a sessão vale para sempre.
// export function getSession(req: Request): Session | null {
//   const header = req.headers.get("authorization") ?? "";
//   const token = header.startsWith("Bearer ") ? header.slice(7) : "";
//   return sessions.get(token) ?? null;
// }

// export function resetAuthState(): void {
//   sessions.clear();
// }

import { randomUUID } from "node:crypto";

export type Session = {
  userId: number;
  username: string;
  role: string;
  createdAt: number;
};

const SESSION_DURATION = 15 * 60 * 1000;

type G = typeof globalThis & {
  __labSessions?: Map<string, Session>;
};

const g = globalThis as G;

const sessions = (g.__labSessions ??= new Map<string, Session>());

export function createSession(user: {
  id: number;
  username: string;
  role: string;
}): string {
  const token = randomUUID();

  sessions.set(token, {
    userId: user.id,
    username: user.username,
    role: user.role,
    createdAt: Date.now(),
  });

  return token;
}

export function getSession(req: Request): Session | null {
  const authorization = req.headers.get("authorization") ?? "";

  if (!authorization.startsWith("Bearer ")) {
    return null;
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    return null;
  }

  const session = sessions.get(token);

  if (!session) {
    return null;
  }

  if (Date.now() - session.createdAt >= SESSION_DURATION) {
    sessions.delete(token);
    return null;
  }

  return session;
}

export function resetAuthState(): void {
  sessions.clear();
}
