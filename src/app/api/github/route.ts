import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';

// Rota administrativa do FastLink.
// Segurança:
// - Exige o token de admin do servidor (variável FASTLINK_ADMIN_TOKEN),
//   enviado pelo painel no cabeçalho "x-admin-token". Sem ele, nada executa.
// - O token do GitHub vem SOMENTE da variável de ambiente do servidor
//   (GITHUB_TOKEN). Tokens enviados pelo navegador são ignorados.
// - O repositório de destino é fixo (variáveis do servidor ou padrão abaixo),
//   para a rota nunca escrever em outro repositório.
// - Slug, título e URLs são validados; redirecionamento só para https://.

const MAX_BODY_BYTES = 16 * 1024;
const SLUG_RE = /^[A-Za-z0-9-]{1,64}$/;

function isAuthorized(request: Request): boolean {
  const expected = process.env.FASTLINK_ADMIN_TOKEN;
  if (!expected) return false; // sem token configurado no servidor, rota fechada
  const provided =
    request.headers.get('x-admin-token') ||
    (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function isHttpsUrl(value: unknown, maxLength = 2048): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > maxLength) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Requisição muito grande.' }, { status: 413 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 });
    }

    const { slug, title, image, destinationUrl } = body as Record<string, unknown>;

    if (typeof slug !== 'string' || !SLUG_RE.test(slug)) {
      return NextResponse.json(
        { error: 'Slug inválido: use apenas letras, números e hífen (máx. 64).' },
        { status: 400 }
      );
    }
    if (typeof title !== 'string' || title.trim().length === 0 || title.length > 120) {
      return NextResponse.json({ error: 'Título inválido (máx. 120 caracteres).' }, { status: 400 });
    }
    if (image !== undefined && image !== '' && !isHttpsUrl(image)) {
      return NextResponse.json({ error: 'Imagem inválida: use uma URL https://.' }, { status: 400 });
    }
    const finalDestination =
      destinationUrl === undefined || destinationUrl === ''
        ? 'https://wa.me/5511953390946'
        : destinationUrl;
    if (!isHttpsUrl(finalDestination)) {
      return NextResponse.json(
        { error: 'URL de destino inválida: somente https:// é aceito.' },
        { status: 400 }
      );
    }

    const githubToken = process.env.GITHUB_TOKEN;
    if (!githubToken) {
      return NextResponse.json({ error: 'Servidor sem GITHUB_TOKEN configurado.' }, { status: 503 });
    }

    const repoOwner = process.env.GITHUB_REPO_OWNER || 'Felllipee';
    const repoName = process.env.GITHUB_REPO_NAME || 'site-animado';
    const safeSlug = slug.toLowerCase();

    const path = 'src/data/fastlinks.json';
    const apiUrl = `https://api.github.com/repos/${repoOwner}/${repoName}/contents/${path}`;

    // 1. Fetch current file
    const getRes = await fetch(apiUrl, {
      headers: {
        Authorization: `token ${githubToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
      cache: 'no-store',
    });

    let sha = '';
    let currentData: Array<Record<string, unknown>> = [];

    if (getRes.ok) {
      const getJson = await getRes.json();
      sha = getJson.sha;
      const content = Buffer.from(getJson.content, 'base64').toString('utf-8');
      try {
        const parsed = JSON.parse(content);
        currentData = Array.isArray(parsed) ? parsed : [];
      } catch {
        currentData = [];
      }
    } else if (getRes.status !== 404) {
      return NextResponse.json(
        { error: 'Erro ao conectar no GitHub. Verifique a configuração do servidor.' },
        { status: 502 }
      );
    }

    // 2. Append new data (update if slug already exists)
    currentData = currentData.filter((item) => item.slug !== safeSlug);

    currentData.push({
      slug: safeSlug,
      title: title.trim(),
      image: typeof image === 'string' ? image : '',
      destinationUrl: finalDestination,
      createdAt: new Date().toISOString(),
    });

    // 3. Encode back to base64
    const newContent = Buffer.from(JSON.stringify(currentData, null, 2)).toString('base64');

    // 4. Commit updated file to GitHub
    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        Authorization: `token ${githubToken}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `FastLink Admin: Novo link gerado '/p/${safeSlug}'`,
        content: newContent,
        sha: sha || undefined,
      }),
    });

    if (!putRes.ok) {
      return NextResponse.json({ error: 'Erro ao fazer o commit no GitHub.' }, { status: 502 });
    }

    return NextResponse.json({
      success: true,
      message: 'Link gerado com sucesso! A Vercel começará a atualizar o site em breve.',
    });
  } catch {
    return NextResponse.json({ error: 'Erro interno do servidor.' }, { status: 500 });
  }
}
