---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Intercepting Routes

Intercepting routes permite carregar uma rota de outra parte da aplicação dentro do layout atual. Esse paradigma de roteamento é útil quando você deseja exibir o conteúdo de uma rota sem que o usuário mude de contexto.

Por exemplo, ao clicar em uma foto em um feed, você pode exibir a foto em um modal sobrepondo o feed. Nesse caso, o Next.js intercepta a rota `/photo/123`, mascara a URL e a sobrepõe sobre `/feed`.

<!-- slide -->

### Convenção

As rotas de intercepção podem ser definidas com a convenção `(..)`, que é semelhante à convenção de caminho relativo `../`, mas para segmentos de rota.

Você pode usar:

- `(.)` para corresponder segmentos no mesmo nível.
- `(..)` para corresponder segmentos um nível acima.
- `(..)(..)` para corresponder segmentos dois níveis acima.
- `(...)` para corresponder segmentos a partir do diretório raiz `app`.

Por exemplo, você pode interceptar o segmento `photo` dentro do segmento `feed` criando um diretório `(..)photo`.

<!-- slide -->

### Exemplo de Estrutura de Pastas

```
app/
  feed/
    page.tsx
    (..)photo/
      page.tsx
```

-

<!-- slide -->

### Exemplo de Modais

Rotas de intercepção podem ser usadas junto com Rotas Paralelas para criar modais. Isso permite resolver desafios comuns ao construir modais, como:

- Tornar o conteúdo do modal compartilhável por meio de uma URL.
- Preservar o contexto quando a página é atualizada, em vez de fechar o modal.
- Fechar o modal na navegação para trás, em vez de ir para a rota anterior.
- Reabrir o modal na navegação para frente.

<!-- slide -->

#### Exemplo de Modal

```typescript
// app/@modal/(..)photo/page.tsx
import { Modal } from "@/app/ui/modal";
import { Photo } from "@/app/ui/photo";

export default function Page() {
  return (
    <Modal>
      <Photo />
    </Modal>
  );
}
```

-

Nesse exemplo, o caminho para o segmento `photo` pode usar o matcher `(..)`, já que `@modal` é um slot e não um segmento. Isso significa que a rota `photo` está apenas um nível de segmento acima, apesar de estar dois níveis de sistema de arquivos acima.

<!-- slide -->
