import { notFound } from 'next/navigation';
import fs from 'fs/promises';
import path from 'path';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'src/data/fastlinks.json');
  let fastlinks: any[] = [];
  try {
    const file = await fs.readFile(filePath, 'utf8');
    fastlinks = JSON.parse(file);
  } catch (e) {}

  if (fastlinks.length === 0) {
    return [{ slug: 'dummy-link' }];
  }

  return fastlinks.map((link) => ({
    slug: link.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // Fix params awaiting issue for Next.js 15+ if needed, but here it's fine for 14.
  const filePath = path.join(process.cwd(), 'src/data/fastlinks.json');
  let fastlinks: any[] = [];
  try {
    const file = await fs.readFile(filePath, 'utf8');
    fastlinks = JSON.parse(file);
  } catch (e) {}

  const link = fastlinks.find(l => l.slug === params.slug);
  if (!link) return { title: 'Página não encontrada' };

  return {
    title: link.title,
    description: 'Clique para acessar a promoção especial do FastPlayer!',
    openGraph: {
      title: link.title,
      description: 'Clique para acessar a promoção especial do FastPlayer!',
      images: [link.image],
    },
  };
}

export default async function FastLinkPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(process.cwd(), 'src/data/fastlinks.json');
  let fastlinks: any[] = [];
  try {
    const file = await fs.readFile(filePath, 'utf8');
    fastlinks = JSON.parse(file);
  } catch (e) {}

  const link = fastlinks.find(l => l.slug === params.slug);
  if (!link) notFound();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 relative z-20 pt-32">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6 mx-auto"></div>
      <h1 className="text-3xl font-bold font-outfit mb-4">Redirecionando para a sua oferta...</h1>
      <p className="text-gray-400">Aguarde um momento.</p>
      
      {/* Fallbacks para redirecionamento imediato */}
      <meta httpEquiv="refresh" content={`0; url=${link.destinationUrl}`} />
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace("${link.destinationUrl}");` }} />
    </div>
  );
}
