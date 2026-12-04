import { prisma } from '../../../../lib/prisma';
import { NextResponse } from 'next/server';
import { readJson } from '../../../../lib/request';
import { getUserFromRequest } from '../../../../lib/serverAuth';

const commentSelect = { id: true, content: true, createdAt: true, userId: true, user: { select: { username: true } } };

export async function POST(req) {
  try {
    const user = await getUserFromRequest(req);
    if (!user || !user.sub) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await readJson(req);
    const content = typeof body?.content === 'string' ? body.content.trim() : '';
    if (!content || content.length > 10000) {
      return NextResponse.json({ error: 'Comment must contain 1 to 10000 characters' }, { status: 400 });
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        userId: user.sub,
      },
      select: commentSelect,
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error('Comments request failed:', error.code || error.name);
    return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const comments = await prisma.comment.findMany({
      select: commentSelect,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(comments, { status: 200 });
  } catch (error) {
    console.error('Comments request failed:', error.code || error.name);
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
  }
}