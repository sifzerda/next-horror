// lib/prisma.js
import { PrismaClient } from '@prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaPg } from '@prisma/adapter-pg';
import { validateTestDatabase } from './testDatabase.mjs';

function createPrisma() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not defined');
  if (process.env.HORROR_E2E_LOCAL_DB === '1') {
    const dummy = 'postgresql://unused:unused@127.0.0.1:1/unused';
    if (connectionString !== dummy) validateTestDatabase(connectionString);
    return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  }
  return new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
}

export const prisma = globalThis.prisma ?? createPrisma();

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;
