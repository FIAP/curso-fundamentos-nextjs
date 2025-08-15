---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Roteamento no Next.js

O Next.js utiliza um sistema de roteamento baseado no sistema de arquivos, o que significa que pastas e arquivos dentro do diretório `app` definem as rotas da aplicação. Este documento detalha como criar layouts, páginas, rotas aninhadas, segmentos dinâmicos e como trabalhar com parâmetros de rota e query params.

<!-- slide -->

## Criando uma Página

Uma página é uma interface de usuário renderizada em uma rota específica. Para criar uma página, adicione um arquivo `page.tsx` dentro do diretório `app` e exporte um componente React como padrão. Por exemplo, para criar a página inicial (`/`):

```typescript
// app/page.tsx
export default function Page() {
  return <h1>Hello Next.js!</h1>;
}
```

-

<!-- slide -->

## Criando Rotas Aninhadas

Rotas aninhadas são compostas por múltiplos segmentos de URL. Por exemplo, a rota `/blog/[slug]` é composta pelos segmentos:

- `/` (Segmento Raiz)
- `blog` (Segmento)
- `[slug]` (Segmento dinâmico)

<!-- slide -->

Para criar rotas aninhadas, crie pastas dentro do diretório `app`. Por exemplo, para adicionar a rota `/blog`, crie uma pasta `blog` e adicione um arquivo `page.tsx`:

```typescript
// app/blog/page.tsx
export default async function Page() {
  const posts = await getPosts();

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

Para criar uma rota para um post específico, adicione uma pasta `[slug]` dentro de `blog` e um arquivo `page.tsx`:

```typescript
// app/blog/[slug]/page.tsx
export default function Page() {
  return <h1>Hello, Blog Post Page!</h1>;
}
```

-

<!-- slide -->

## Segmentos Dinâmicos

Segmentos dinâmicos permitem criar rotas geradas a partir de dados. Para criar um segmento dinâmico, envolva o nome da pasta em colchetes, como `[slug]`. Por exemplo:

```typescript
// app/blog/[slug]/page.tsx
export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
```

-

<!-- slide -->

### Trabalhando com `params`

- **Server-Side**: O objeto `params` é passado automaticamente para páginas e layouts dentro de segmentos dinâmicos. Ele contém os valores dos segmentos dinâmicos da URL.
- **Client-Side**: Para acessar os parâmetros no cliente, você pode usar o hook `useRouter` do Next.js:

```typescript
import { useRouter } from "next/router";

export default function Component() {
  const router = useRouter();
  const { slug } = router.query;

  return <p>Slug: {slug}</p>;
}
```

-

<!-- slide -->

### Catch-all Segments

Os segmentos dinâmicos podem ser estendidos para capturar todos os segmentos subsequentes adicionando uma reticência dentro dos colchetes: `[...nomeDaPasta]`.

Por exemplo, `app/shop/[...slug]/page.tsx` corresponderá a `/shop/clothes`, mas também a `/shop/clothes/tops`, `/shop/clothes/tops/t-shirts` e assim por diante.

<!-- slide -->

#### Exemplo de Estrutura de Rotas e URLs Correspondentes

| Rota                          | URL de Exemplo | `params`                    |
| ----------------------------- | -------------- | --------------------------- |
| `app/shop/[...slug]/page.tsx` | `/shop/a`      | `{ slug: ['a'] }`           |
| `app/shop/[...slug]/page.tsx` | `/shop/a/b`    | `{ slug: ['a', 'b'] }`      |
| `app/shop/[...slug]/page.tsx` | `/shop/a/b/c`  | `{ slug: ['a', 'b', 'c'] }` |

-

<!-- slide -->

### Optional Catch-all Segments

Os segmentos catch-all podem ser tornados opcionais incluindo o parâmetro em colchetes duplos: `[[...nomeDaPasta]]`.

Por exemplo, `app/shop/[[...slug]]/page.tsx` também corresponderá a `/shop`, além de `/shop/clothes`, `/shop/clothes/tops`, `/shop/clothes/tops/t-shirts`.

<!-- slide -->

#### Diferença entre Catch-all e Optional Catch-all

Com o optional catch-all, a rota sem o parâmetro também é correspondida (como `/shop` no exemplo acima).

<!-- slide -->

#### Exemplo de Estrutura de Rotas e URLs Correspondentes

| Rota                            | URL de Exemplo | `params`                    |
| ------------------------------- | -------------- | --------------------------- |
| `app/shop/[[...slug]]/page.tsx` | `/shop`        | `{ slug: undefined }`       |
| `app/shop/[[...slug]]/page.tsx` | `/shop/a`      | `{ slug: ['a'] }`           |
| `app/shop/[[...slug]]/page.tsx` | `/shop/a/b`    | `{ slug: ['a', 'b'] }`      |
| `app/shop/[[...slug]]/page.tsx` | `/shop/a/b/c`  | `{ slug: ['a', 'b', 'c'] }` |

-

<!-- slide -->

### Tipos no TypeScript

Ao usar TypeScript, você pode adicionar tipos para os `params` dependendo do segmento de rota configurado.

<!-- slide -->

#### Exemplo de Definições de Tipos

| Rota                                 | Definição de Tipo de `params`            |
| ------------------------------------ | ---------------------------------------- |
| `app/blog/[slug]/page.tsx`           | `{ slug: string }`                       |
| `app/shop/[...slug]/page.tsx`        | `{ slug: string[] }`                     |
| `app/shop/[[...slug]]/page.tsx`      | `{ slug?: string[] }`                    |
| `app/[categoryId]/[itemId]/page.tsx` | `{ categoryId: string, itemId: string }` |

-

<!-- slide -->

## Query Params

Query params são parâmetros adicionais na URL, geralmente usados para filtros ou paginação. Eles podem ser acessados tanto no lado do servidor quanto no cliente.

<!-- slide -->

### Lado do Servidor

No lado do servidor, use a prop `searchParams` para acessar os query params:

```typescript
// app/page.tsx
export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const filters = searchParams.filters;

  return <p>Filters: {filters}</p>;
}
```

-

<!-- slide -->

### Lado do Cliente

No lado do cliente, use o hook `useSearchParams`:

```typescript
import { useSearchParams } from "next/navigation";

export default function Component() {
  const searchParams = useSearchParams();
  const filters = searchParams.get("filters");

  return <p>Filters: {filters}</p>;
}
```

-

<!-- slide -->

## Navegando entre Páginas

Use o componente `<Link>` para navegar entre rotas. Ele estende a tag `<a>` do HTML para oferecer pré-carregamento e navegação no lado do cliente:

```typescript
import Link from "next/link";

export default function PostList({
  posts,
}: {
  posts: { slug: string; title: string }[];
}) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}
```

-

<!-- slide -->
