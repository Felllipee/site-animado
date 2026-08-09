// src/lib/tmdb.ts
const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MzliODE3NTc1YmU2Y2JkNjhhMGU4ODZiYzQxNDg1MCIsIm5iZiI6MTY2MjIxODAzMy4zOTkwMDAyLCJzdWIiOiI2MzEzNmYzMTAyODQyMDAwODMwZDFjZTkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.wAUnWnw_rV_dipNRCpolSudkAWUfNOpmAQ7eSeY_Sm0';
const BASE_URL = 'https://api.themoviedb.org/3';

export interface TMDBMovie {
  id: number;
  title?: string;
  name?: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
}

const FALLBACK_MOVIES: TMDBMovie[] = [
  {
    id: 1,
    title: 'O Cavaleiro das Trevas (Filme)',
    backdrop_path: '/photo-1509347528160-9a9e3378fc04?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Batman enfrenta o Coringa.'
  },
  {
    id: 2,
    title: 'Breaking Bad (Série)',
    backdrop_path: '/photo-1518676590629-3dcbd9c5a5c9?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Professor de química vira produtor de metanfetamina.'
  },
  {
    id: 3,
    title: 'A Origem (Filme)',
    backdrop_path: '/photo-1446776811953-b23d57bd21aa?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Ladrão de sonhos.'
  },
  {
    id: 4,
    title: 'Stranger Things (Série)',
    backdrop_path: '/photo-1614850523459-c2f4c699c52e?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Ficção científica anos 80.'
  },
  {
    id: 5,
    title: 'Interestelar (Filme)',
    backdrop_path: '/photo-1462331940025-496dfbfc7564?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Viagem espacial.'
  },
  {
    id: 6,
    title: 'Game of Thrones (Série)',
    backdrop_path: '/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Fantasia medieval.'
  },
  {
    id: 7,
    title: 'Vingadores: Ultimato (Filme)',
    backdrop_path: '/photo-1626814026160-2237a95fc5a0?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'A batalha final.'
  },
  {
    id: 8,
    title: 'The Last of Us (Série)',
    backdrop_path: '/photo-1571596828558-8547372cf937?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Apocalipse zumbi.'
  },
  {
    id: 9,
    title: 'Matrix (Filme)',
    backdrop_path: '/photo-1526374965328-7f61d4dc18c5?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Ficção científica e realidade virtual.'
  },
  {
    id: 10,
    title: 'Peaky Blinders (Série)',
    backdrop_path: '/photo-1605806616949-1e87b487cb2a?q=80&w=2000&auto=format&fit=crop',
    poster_path: '',
    overview: 'Gangue na Inglaterra de 1919.'
  }
];

export async function getTrending(): Promise<TMDBMovie[]> {
  if (!TMDB_API_KEY) {
    console.warn("⚠️ NEXT_PUBLIC_TMDB_API_KEY não encontrada. Usando dados estáticos de fallback.");
    return FALLBACK_MOVIES;
  }

  try {
    let url = `${BASE_URL}/trending/all/day?language=pt-BR`;
    let headers: any = {};
    
    if (TMDB_API_KEY.length > 50) {
      headers['Authorization'] = `Bearer ${TMDB_API_KEY}`;
    } else {
      url += `&api_key=${TMDB_API_KEY}`;
    }

    const res = await fetch(url, {
      headers,
      next: { revalidate: 3600 } // Cache por 1 hora
    });
    
    if (!res.ok) throw new Error('Falha ao buscar TMDB');
    
    const data = await res.json();
    // Separa filmes e séries
    const movies = data.results.filter((m: any) => m.media_type === 'movie' && m.backdrop_path);
    const tvs = data.results.filter((m: any) => m.media_type === 'tv' && m.backdrop_path);
    
    // Intercala eles para garantir Filme -> Série -> Filme -> Série
    const interleaved = [];
    const maxLength = Math.max(movies.length, tvs.length);
    for (let i = 0; i < maxLength; i++) {
      if (movies[i]) interleaved.push(movies[i]);
      if (tvs[i]) interleaved.push(tvs[i]);
    }
    
    return interleaved;
  } catch (error) {
    console.error("Erro na API TMDB:", error);
    return FALLBACK_MOVIES;
  }
}

export async function getTrendingMovies(): Promise<TMDBMovie[]> {
  if (!TMDB_API_KEY) return FALLBACK_MOVIES;
  try {
    let url = `${BASE_URL}/trending/movie/day?language=pt-BR`;
    let headers: any = {};
    if (TMDB_API_KEY.length > 50) {
      headers['Authorization'] = `Bearer ${TMDB_API_KEY}`;
    } else {
      url += `&api_key=${TMDB_API_KEY}`;
    }
    const res = await fetch(url, { headers, next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Falha');
    const data = await res.json();
    return data.results.filter((m: any) => m.backdrop_path && m.poster_path);
  } catch {
    return FALLBACK_MOVIES;
  }
}

export async function getTrendingSeries(): Promise<TMDBMovie[]> {
  if (!TMDB_API_KEY) return FALLBACK_MOVIES;
  try {
    let url = `${BASE_URL}/trending/tv/day?language=pt-BR`;
    let headers: any = {};
    if (TMDB_API_KEY.length > 50) {
      headers['Authorization'] = `Bearer ${TMDB_API_KEY}`;
    } else {
      url += `&api_key=${TMDB_API_KEY}`;
    }
    const res = await fetch(url, { headers, next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Falha');
    const data = await res.json();
    return data.results.filter((m: any) => m.backdrop_path && m.poster_path);
  } catch {
    return FALLBACK_MOVIES;
  }
}
