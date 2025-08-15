---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Layouts e Pages (Explicação detalhada)

Layouts são componentes React especiais que definem a UI compartilhada entre múltiplas rotas no diretório `app/` do Next.js. Eles permitem manter estado, preservar interatividade e evitar re-renderizações desnecessárias durante a navegação — tornando a experiência mais rápida e fluida.

<!-- slide -->

### O que é um layout

- Um layout é um arquivo `layout.tsx` (ou `layout.jsx`) presente dentro de um segmento de rota (uma pasta em `app/`).
- O layout envolve as páginas e outros layouts filhos através da prop `children`.
- O root layout (em `app/layout.tsx`) é obrigatório e deve incluir as tags `<html>` e `<body>`.

<!-- slide -->

### Root layout — exemplo mínimo

```typescript
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <header>
          <nav>/* Navegação global */</nav>
        </header>
        <main>{children}</main>
        <footer>/* Rodapé global */</footer>
      </body>
    </html>
  );
}
```

-

<!-- slide -->

### Layouts aninhados

Você pode colocar `layout.tsx` em subpastas para criar layouts específicos de um segmento. O layout do nível superior envolve o layout do nível inferior. Isso é ótimo para padrões como dashboards com sidebar e subseções com cabeçalhos próprios.

<!-- slide -->

Neste exemplo, `app/layout.tsx` -> `app/dashboard/layout.tsx` -> `app/dashboard/page.tsx` compõem a árvore de layouts/páginas.

```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <aside>/* Sidebar */</aside>
      <section>{children}</section>
    </div>
  );
}
```

-

<!-- slide -->

### Persistência de estado e navegação

- Layouts preservam a UI entre navegações quando a rota compartilha o mesmo layout. Elementos como menus abertos, inputs controlados e players de mídia podem continuar ativos sem perder estado.
- Isso acontece porque o Next.js não desmonta o layout; ele apenas substitui os `children` correspondentes à rota atual.

<!-- slide -->

### Quando usar `layout` vs `template`

- `layout` é para UI que deve persistir entre navegações (sidebar, nav, contexto global).
- `template` (arquivo `template.tsx`) é um padrão para estruturas que **não** devem preservar estado entre navegações — o Next.js recria o template a cada navegação no segmento. Use `template` para páginas que precisam ser sempre 'resetadas' ao trocar de rota.

<!-- slide -->

### Layouts e componentes Server / Client

- Arquivos em `app/` são, por padrão, Server Components. Você pode usar `use client` no topo de arquivos que precisam ser Client Components.
- Se um layout precisar de código cliente (eventos, estado local com hooks), marque-o como `use client`.

<!-- slide -->

Exemplo de layout híbrido (Server layout contendo um componente cliente):

```typescript
// app/layout.tsx  (Server Component)
import UserMenu from "@/components/UserMenu"; // UserMenu é um Client Component (usa hooks)

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <UserMenu />
        <main>{children}</main>
      </body>
    </html>
  );
}

// components/UserMenu.tsx
("use client");
import { useState } from "react";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen((v) => !v)}>Menu</button>
      {open && <div>Opções do usuário</div>}
    </div>
  );
}
```

-

<!-- slide -->

### Integração com `loading`, `error` e `not-found`

- Você pode adicionar `loading.tsx`, `error.tsx` e `not-found.tsx` dentro do mesmo segmento do layout para tratar estados de carregamento, erros e 404 locais. Esses arquivos tornam a UX consistente e centralizada por segmento.

<!-- slide -->

### Boas práticas

- Coloque navigation, footer e elementos de UI persistentes em layouts.
- Evite colocar grandes operações assincronas repetidas em layouts — prefira que páginas façam fetch específico, ou use cache compartilhado.
- Use layouts aninhados para separar responsabilidades (ex.: `app/(auth)/layout.tsx` para rotas autenticadas).
- Prefira pequenos Client Components dentro do Server Layout ao invés de transformar todo o layout em client.

<!-- slide -->

### Exemplos de uso prático

- Navbar global: `app/layout.tsx` com links e logo.
- Dashboard: `app/dashboard/layout.tsx` com sidebar e header secundário.
- Área autenticada: layout que valida sessão (pode chamar uma função de servidor para checar autenticação) e redireciona se necessário.
- Modais e overlays: usar rotas de interceptação ou slots (rotas paralelas) para permitir deep linking de modais mantendo o contexto da página principal.

<!-- slide -->

### Erros comuns

- Esquecer as tags `<html>` e `<body>` no root layout (causa erro de build).
- Tornar todo o layout um Client Component sem necessidade, perdendo benefícios do Server Component.
- Colocar estado que precisa ser resetado em `layout` quando deveria estar em `page` ou `template`.

<!-- slide -->

## Rotas Paralelas

Rotas paralelas permitem renderizar simultaneamente ou condicionalmente uma ou mais páginas dentro do mesmo layout. Elas são úteis para seções altamente dinâmicas de um aplicativo, como dashboards e feeds em redes sociais.

<!-- slide -->

### Convenção

Rotas paralelas são criadas usando slots nomeados. Slots são definidos com a convenção de pasta `@nome`. Por exemplo, a seguinte estrutura de arquivos define dois slots: `@analytics` e `@team`:

```
app/
  layout.tsx
  @analytics/
    page.tsx
  @team/
    page.tsx
```

-

<!-- slide -->

### Exemplo de Layout com Slots

Os slots são passados como props para o layout pai compartilhado. Por exemplo:

```typescript
// app/layout.tsx
export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <>
      {children}
      {team}
      {analytics}
    </>
  );
}
```

-

<!-- slide -->

### Exemplo de Rotas Condicionais

Você pode usar rotas paralelas para renderizar condicionalmente com base em condições, como o papel do usuário:

```typescript
// app/dashboard/layout.tsx
import { checkUserRole } from "@/lib/auth";

export default function Layout({
  user,
  admin,
}: {
  user: React.ReactNode;
  admin: React.ReactNode;
}) {
  const role = checkUserRole();
  return role === "admin" ? admin : user;
}
```

-

<!-- slide -->

### Exemplo de Modais

Rotas paralelas podem ser usadas com rotas de intercepção para criar modais que suportam deep linking. Por exemplo:

```typescript
// app/@auth/(.)login/page.tsx
import { Modal } from "@/app/ui/modal";
import { Login } from "@/app/ui/login";

export default function Page() {
  return (
    <Modal>
      <Login />
    </Modal>
  );
}
```

-

<!-- slide -->

### Exemplo de Tabs

Você pode adicionar um layout dentro de um slot para permitir que os usuários naveguem independentemente. Por exemplo:

```typescript
// app/@analytics/layout.tsx
import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav>
        <Link href="/page-views">Page Views</Link>
        <Link href="/visitors">Visitors</Link>
      </nav>
      <div>{children}</div>
    </>
  );
}
```

-

<!-- slide -->
