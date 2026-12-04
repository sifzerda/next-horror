import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { readJson } from '../../../../lib/request';
import { signJWT } from '../../../../lib/auth';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    },
  });
}

export async function POST(req) {
  try {
    const { email, password, username } = (await readJson(req)) || {};

    if (typeof email !== 'string' || !email.trim() || email.length > 254 || typeof password !== 'string' || typeof username !== 'string' || !username.trim() || username.length > 100) {
      return jsonResponse({ error: 'Valid email, username and password are required' }, 400);
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      return jsonResponse({ error: 'Invalid email format' }, 400);
    }

    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
      return jsonResponse({ error: 'Password must be at least 8 characters and at most 72 UTF-8 bytes' }, 400);
    }

    const existingUsername = await prisma.user.findUnique({ where: { username }, select: { id: true } });
    if (existingUsername) {
      return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existingUser) {
      return jsonResponse({ error: 'User already exists' }, 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        username,
      },
      select: { id: true, email: true, username: true },
    });

    // Automatically sign a token after successful signup
    const token = await signJWT({ sub: user.id, email: user.email, username: user.username }, { expiresIn: '1h' });

    return jsonResponse({ message: 'User created successfully', token }, 201);
  } catch (error) {
    if (error.code === 'P2002') return jsonResponse({ error: 'Email or username already taken' }, 409);
    console.error('Signup error:', error.code || error.name);
    return jsonResponse({ error: 'Internal server error' }, 500);
  }
}
