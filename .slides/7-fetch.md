---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Fetching Data — Visão Geral

Nesta seção veremos como buscar dados em Server e Client Components, como usar streaming com Suspense e como organizar fetches (sequencial, paralelo, preload).

<!-- slide -->

### Server Components — fetch API

Em Server Components você pode usar `fetch` diretamente transformando o componente em `async` e aguardando a chamada:

```tsx
// app/blog/page.tsx
export default async function Page() {
  const data = await fetch("https://api.vercel.app/blog");
  const posts = await data.json();
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

-

<!-- slide -->

### Server Components — ORM / Database

Como a renderização acontece no servidor, você pode usar ORMs ou clientes de banco de dados diretamente:

```tsx
import { db, posts } from "@/lib/db";

export default async function Page() {
  const allPosts = await db.select().from(posts);
  return (
    <ul>
      {allPosts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

-

<!-- slide -->

### Client Components — opções para buscar dados

Em Client Components você pode usar:

- **React `use`** — hook que "desembrulha" Promises, permitindo streaming de dados do servidor
- **Bibliotecas de comunidade** como SWR ou React Query (gerenciam cache, revalidação, etc.)

<!-- slide -->

#### O que é o hook `use` do React?

O `use` é um hook que permite "ler" o valor de uma Promise dentro de um componente. Quando a Promise ainda não foi resolvida, o componente fica suspenso até que os dados cheguem.

**Como funciona**: Server Component inicia o fetch → passa Promise para Client Component → `use()` extrai os dados quando prontos.

<!-- slide -->

#### Streaming com React `use` e Suspense

Busque os dados no Server Component e passe a Promise para um Client Component. Use `Suspense` para streaming:

```tsx
// app/blog/page.tsx
import Posts from "@/app/ui/posts";
import { Suspense } from "react";

export default function Page() {
  // Não await — passe a promise
  const posts = getPosts();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Posts posts={posts} />
    </Suspense>
  );
}

// app/ui/posts.tsx (Client Component)
("use client");
import { use } from "react";

export default function Posts({
  posts,
}: {
  posts: Promise<{ id: string; title: string }[]>;
}) {
  const allPosts = use(posts);
  return (
    <ul>
      {allPosts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

-

<!-- slide -->

### O que é SWR?

**SWR** (stale-while-revalidate) é uma biblioteca React para busca de dados que:

- **Cache inteligente**: mantém dados em cache e revalida em background
- **Revalidação automática**: atualiza dados quando a aba volta ao foco, conexão é restaurada, etc.
- **Estados prontos**: `data`, `error`, `isLoading` sem configuração extra
- **Deduplica requisições**: múltiplas chamadas com mesma chave = uma única requisição

### Client Libraries (ex.: SWR)

Exemplo com SWR em um Client Component:

```tsx
"use client";
import useSWR from "swr";

// Função fetcher: como buscar dados (pode reutilizar)
const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function BlogPage() {
  // SWR gerencia cache, loading, error automaticamente
  const { data, error, isLoading } = useSWR(
    "https://api.vercel.app/blog", // chave (também serve como URL)
    fetcher // como buscar
  );

  if (isLoading) return <div>Carregando posts...</div>;
  if (error) return <div>Erro ao carregar: {String(error)}</div>;

  return (
    <ul>
      {data.map((post: { id: string; title: string }) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

-

<!-- slide -->

### O que é Streaming no Next.js?

**Streaming** é o envio progressivo de partes da página do servidor para o cliente, ao invés de esperar tudo ficar pronto.

**Analogia**: Como assistir Netflix — você começa a ver o filme enquanto o resto ainda está "baixando", ao invés de esperar o download completo.

**No Next.js**: partes da página são enviadas conforme ficam prontas, melhorando a percepção de velocidade.

### Streaming e loading.js

Crie `loading.tsx` no mesmo segmento da página para um loading global daquele segmento. O Next.js automaticamente empacota a página em um `<Suspense>`.

**Exemplo**: `app/blog/loading.tsx` mostra loading enquanto `app/blog/page.tsx` carrega.

```tsx
// app/blog/loading.tsx
export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
}
```

-

<!-- slide -->

### Exemplo Didático de Streaming

Imagine uma página de dashboard com 3 seções: Header (rápido), Analytics (lento), Comentários (médio).

**Sem streaming**: usuário espera TUDO carregar (3s) para ver qualquer coisa.
**Com streaming**: Header aparece imediatamente → Comentários (1s) → Analytics (3s).

```tsx
export default function Dashboard() {
  return (
    <div>
      {/* Aparece imediatamente */}
      <header>
        <h1>Dashboard</h1>
      </header>

      {/* Aparece quando pronto */}
      <Suspense fallback={<div>Carregando comentários...</div>}>
        <Comments />
      </Suspense>

      {/* Aparece por último */}
      <Suspense fallback={<div>Carregando analytics...</div>}>
        <Analytics />
      </Suspense>
    </div>
  );
}
```

### Suspense granular

Use `<Suspense>` para fazer streaming granular (por seções da página):

```tsx
import { Suspense } from "react";
import BlogList from "@/components/BlogList";
import BlogListSkeleton from "@/components/BlogListSkeleton";

export default function BlogPage() {
  return (
    <div>
      {/* Conteúdo estático — aparece imediatamente */}
      <header>
        <h1>Bem-vindos ao Blog</h1>
        <p>Confira os posts mais recentes abaixo.</p>
      </header>
      <main>
        {/* Conteúdo dinâmico — faz streaming quando pronto */}
        <Suspense fallback={<BlogListSkeleton />}>
          <BlogList />
        </Suspense>
      </main>
    </div>
  );
}
```

-

<!-- slide -->

### Sequencial vs Paralelo

- Sequencial: quando um fetch depende do resultado do anterior. Use `Suspense` para não bloquear a UI inteira.

- Paralelo: inicie múltiplos fetches e resolva com `Promise.all` para acelerar.

Exemplo paralelo:

```tsx
async function getArtist(username: string) {
  const res = await fetch(`https://api.example.com/artist/${username}`);
  return res.json();
}

async function getAlbums(username: string) {
  const res = await fetch(`https://api.example.com/artist/${username}/albums`);
  return res.json();
}

export default async function Page({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const artistData = getArtist(username);
  const albumsData = getAlbums(username);

  const [artist, albums] = await Promise.all([artistData, albumsData]);

  return (
    <>
      <h1>{artist.name}</h1>
      {/* ... */}
    </>
  );
}
```

-

<!-- slide -->

### O que é Preloading?

**Preload** = "pré-carregar" dados antes que sejam efetivamente necessários, antecipando a necessidade.

**Exemplo prático**: Enquanto você verifica se um item está disponível, já começa a carregar os detalhes do item em paralelo. Se estiver disponível, os dados já estarão prontos!

**Como funciona**: Chame a função de fetch (mas sem `await`) → ela inicia em background → quando precisar dos dados, eles provavelmente já estarão carregados.

### Preloading

Você pode pré-carregar dados chamando funções de fetch antes das operações bloqueantes:

```tsx
// Suas funções de dados (você cria essas funções)
import { getItem, checkIsAvailable } from "@/lib/data";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // 1. Inicia o preload (não aguarda)
  preload(id);

  // 2. Faz outra operação
  const isAvailable = await checkIsAvailable(id);

  // 3. Se disponível, usa o componente (dados provavelmente já carregados)
  return isAvailable ? <Item id={id} /> : <div>Item indisponível</div>;
}

// Função de preload que você cria
export const preload = (id: string) => {
  void getItem(id); // 'void' descarta a Promise (não aguarda)
};

// Componente que usa os dados
export async function Item({ id }: { id: string }) {
  const result = await getItem(id); // Dados já carregados pelo preload!
  return <div>{result.title}</div>;
}
```

-

<!-- slide -->

### De onde vem essas funções?

**Você precisa criar as funções de dados!** O Next.js não fornece `getItem`, `checkIsAvailable`, etc.

Exemplo de como criar essas funções em `lib/data.ts`:

```tsx
// lib/data.ts
import { cache } from "react";

// Função básica de fetch
export async function getItem(id: string) {
  const res = await fetch(`https://api.example.com/items/${id}`);
  if (!res.ok) throw new Error("Failed to fetch item");
  return res.json();
}

// Função com cache (evita fetches duplicados)
export const getCachedItem = cache(async (id: string) => {
  return getItem(id);
});

// Função de validação
export async function checkIsAvailable(id: string) {
  const res = await fetch(`https://api.example.com/items/${id}/availability`);
  const data = await res.json();
  return data.available;
}
```

-

<!-- slide -->

### Resumo e Boas práticas

- Prefira Server Components para fetches seguros no servidor e aproveitar streaming.
- Use Suspense e `loading.tsx` para melhorar UX em rotas com dados lentos.
- **Deduplicação**: aproveite o cache do fetch e `cache` do React para evitar requisições duplicadas.
- **SWR/React Query**: ótimos para Client Components que precisam de revalidação automática.
- **Streaming**: melhora percepção de velocidade enviando partes da página progressivamente.
- Teste sempre em `next build` (produção), pois cache/ordering pode diferir do desenvolvimento.
