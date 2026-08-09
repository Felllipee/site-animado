import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken: bodyToken, repoOwner, repoName, slug, title, image, destinationUrl } = body;

    // Usa a variável de ambiente (mais seguro) ou cai para a do painel
    const githubToken = process.env.GITHUB_TOKEN || bodyToken;

    if (!githubToken || !repoOwner || !repoName || !slug || !title) {
      return NextResponse.json({ error: 'Faltam dados obrigatórios (token, repo, slug ou titulo).' }, { status: 400 });
    }

    const path = 'src/data/fastlinks.json';
    const apiUrl = `https://api.github.com/repos/${repoOwner}/${repoName}/contents/${path}`;

    // 1. Fetch current file
    const getRes = await fetch(apiUrl, {
      headers: {
        Authorization: `token ${githubToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
      // Ensure we don't hit Next.js cache
      cache: 'no-store'
    });

    let sha = '';
    let currentData = [];

    if (getRes.ok) {
      const getJson = await getRes.json();
      sha = getJson.sha;
      // Decode base64
      const content = Buffer.from(getJson.content, 'base64').toString('utf-8');
      try {
        currentData = JSON.parse(content);
      } catch (e) {
        currentData = [];
      }
    } else if (getRes.status !== 404) {
      // 404 is fine (file doesn't exist yet), anything else is an error (like bad credentials)
      const errorData = await getRes.json();
      return NextResponse.json({ 
        error: 'Erro ao conectar no GitHub. Verifique o Token, Nome do Usuário e Nome do Repositório.', 
        details: errorData 
      }, { status: getRes.status });
    }

    // 2. Append new data (update if slug already exists)
    currentData = currentData.filter((item: any) => item.slug !== slug);
    
    currentData.push({
      slug,
      title,
      image,
      destinationUrl: destinationUrl || 'https://wa.me/5511953390946', // Fallback default
      createdAt: new Date().toISOString()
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
        message: `FastLink Admin: Novo link gerado '/p/${slug}'`,
        content: newContent,
        sha: sha || undefined, // required if file already exists
      }),
    });

    if (!putRes.ok) {
      const putJson = await putRes.json();
      return NextResponse.json({ error: 'Erro ao fazer o commit no GitHub.', details: putJson }, { status: putRes.status });
    }

    return NextResponse.json({ success: true, message: 'Link gerado com sucesso! A Vercel começará a atualizar o site em breve.' });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Erro interno do servidor.' }, { status: 500 });
  }
}
