import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { validateTestDatabase } from '../lib/testDatabase.mjs';

const username = `e2e_${randomUUID().replaceAll('-', '')}`;
const email = `${username}@example.test`;
const password = 'TestPassword123!';
const content = `Integration comment ${username}`;

test.afterAll(async () => {
  const database = validateTestDatabase(process.env.E2E_DATABASE_URL);
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: database }) });
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (user?.username === username) await prisma.$transaction([
      prisma.comment.deleteMany({ where: { userId: user.id } }),
      prisma.user.delete({ where: { id: user.id } })
    ]);
  } finally {
    await prisma.$disconnect();
  }
});

test('real signup, login, comment submission and safe comment response', async ({ request }) => {
  const signup = await request.post('/api/signup', { data: { email, username, password } });
  expect(signup.status()).toBe(201);
  expect((await signup.json()).token).toBeTruthy();
  const login = await request.post('/api/login', { data: { email, password } });
  expect(login.status()).toBe(200);
  const { token } = await login.json();
  const created = await request.post('/api/comments', { headers: { Authorization: `Bearer ${token}` }, data: { content } });
  expect(created.status()).toBe(201);
  const comment = await created.json();
  expect(comment.content).toBe(content);
  expect(comment.user).toEqual({ username });
  const response = await request.get('/api/comments');
  expect(response.ok()).toBe(true);
  const comments = await response.json();
  expect(comments.find(item => item.id === comment.id)?.user).toEqual({ username });
  for (const item of comments) {
    expect(item.user).not.toHaveProperty('password');
    expect(item.user).not.toHaveProperty('email');
  }
});
