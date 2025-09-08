---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Otimização de Imagens (next/image)

O componente `Image` do Next.js estende a tag HTML `<img>` para fornecer otimizações automáticas:

- Redimensionamento e formatos modernos (ex.: WebP) por dispositivo.
- Estabilidade visual (prevenção de Cumulative Layout Shift) graças à razão de aspecto conhecida.
- Lazy-loading nativo e placeholders (blur) para carregamento mais suave.
- Redimensionamento on-demand, inclusive para imagens remotas.

<!-- slide -->

### Uso básico

```tsx
import Image from "next/image";

export default function Page() {
  return (
    <Image src="/profile.png" alt="Foto do autor" width={500} height={500} />
  );
}
```
-

<!-- slide -->

### Imagens locais vs importadas

- Arquivos em `public/` são referenciados por caminho (`/images/foo.png`) e normalmente exigem `width`/`height` ou `fill`.
- Ao importar uma imagem (ex.: `import Profile from './profile.png'`), o Next.js infere `width`, `height` e `blurDataURL` automaticamente.

```tsx
import ProfileImage from "./profile.png";

export default function Page() {
  return <Image src={ProfileImage} alt="Profile" placeholder="blur" />;
}
```

-

<!-- slide -->

### Imagens remotas

Para usar URLs externas informe `width` e `height` (ou use `fill`) e configure permissões em `next.config.js`:

```tsx
<Image
  src="https://s3.amazonaws.com/my-bucket/profile.png"
  alt="Remote"
  width={500}
  height={500}
/>
```

-

<!-- slide -->

Exemplo de `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.amazonaws.com",
        port: "",
        pathname: "/my-bucket/**",
      },
    ],
  },
};

export default config;
```

-

<!-- slide -->

### Props úteis

- `width`, `height` — define dimensões e evita layout shift.
- `fill` — faz a imagem preencher o contêiner pai (pai deve ter `position: relative`).
- `priority` — carrega com alta prioridade (use em imagens críticas).
- `placeholder="blur"` / `blurDataURL` — blur-up placeholder.
- `sizes` — indica tamanhos responsivos para otimização.

<!-- slide -->

### Boas práticas

- Prefira imagens importadas quando possível (dims e blur automáticos).
- Use `fill` para backgrounds responsivos e garanta dimensões do pai.
- Restrinja `remotePatterns` a domínios específicos.
- Use `priority` apenas em imagens críticas.

<!-- slide -->
