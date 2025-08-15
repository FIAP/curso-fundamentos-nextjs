---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Estilização no Next.js

Next.js oferece múltiplas abordagens para estilizar sua aplicação. A escolha depende do escopo (global vs componente), necessidade de isolamento, desempenho e preferência da equipe.

<!-- slide -->

### Principais opções

- Tailwind CSS — framework utilitário, ótimo para produtividade e consistência.
- CSS Modules — escopo local automático com arquivos `*.module.css`.
- Global CSS — estilos aplicados globalmente (importar em `app/layout.tsx`).
- External Stylesheets — bibliotecas externas (Bootstrap, etc.).
- Sass — preprocessador para estilos mais poderosos.
- CSS-in-JS — styled-components, stitches, etc. (use com cuidado em Server Components).

<!-- slide -->

### CSS Modules

- Arquivos com sufixo `.module.css` são importados como módulos e geram classes com nomes únicos.

Exemplo:

```css
/* app/blog/blog.module.css */
.blog {
  padding: 24px;
}
```

```tsx
import styles from "./blog.module.css";

export default function Page() {
  return <main className={styles.blog}></main>;
}
```

-

Use CSS Modules para estilos específicos de componente quando quiser isolamento sem um framework utilitário.

<!-- slide -->

### Global CSS

- Crie `app/global.css` e importe no root layout para aplicar estilos à aplicação inteira.

```css
/* app/global.css */
body {
  padding: 20px 20px 60px;
  max-width: 680px;
  margin: 0 auto;
}
```

```tsx
import "./global.css";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

-

Observação: importe estilos globais apenas no root ou em layouts que realmente devam aplicar regras globais.

<!-- slide -->

### External Stylesheets

Você pode importar CSS de pacotes externos em qualquer arquivo dentro de `app/`:

```tsx
import "bootstrap/dist/css/bootstrap.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body className="container">{children}</body>
    </html>
  );
}
```

-

Ou use `<link rel="stylesheet" href="..." />` quando apropriado.

<!-- slide -->

### Ordering e Merging

- Next.js otimiza CSS em produção juntando e code-splitting os arquivos. A ordem final depende da ordem de importação.
- Para manter previsibilidade: importe estilos globais e Tailwind no root; contenha imports de módulos em componentes específicos.

Exemplo: `BaseButton` importado antes de `page.module.css` garante que o CSS do botão seja incluído antes.

<!-- slide -->

### Recomendações

- Centralize imports de CSS em um ponto de entrada quando possível.
- Use Tailwind para UI rápida e consistente.
- Use CSS Modules para exceções e estilos que precisam de escopo.
- Extraia estilos compartilhados em componentes reutilizáveis.
- Verifique o comportamento no `next build` — a ordem pode mudar entre dev e prod.

<!-- slide -->

### Desenvolvimento vs Produção

- Dev (next dev): Fast Refresh atualiza estilos imediatamente; JS é necessário para Fast Refresh.
- Prod (next build): CSS é concatenado, minificado e code-split; carregamento otimizado por rota.
- Sempre teste `next build` para garantir a ordem final de CSS.

<!-- slide -->
