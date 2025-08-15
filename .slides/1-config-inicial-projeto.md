---
presentation:
  width: 1500
  height: 900
  theme: blood.css
---

<!-- slide -->

## Hierarquia de Componentes (Ordem de Renderização)

<!-- slide -->

### O que é
O Next define arquivos “especiais” que, quando presentes num segmento de rota, são renderizados numa ordem fixa e recursiva.

<!-- slide -->

### Ordem dentro de cada segmento:
- `layout.tsx` (persistente entre navegações)
- `template.tsx` (re-render a cada navegação)
- `error.tsx` (error boundary daquele segmento)
- `loading.tsx` (suspense boundary daquele segmento)
- `not-found.tsx` (404 escopado ao segmento)
- `page.tsx` ou um `layout.tsx` mais “interno” (roteamento filho)

<!-- slide -->

### Por que existe
Para você compor UI e limites de erro/loading por seção, com herança natural pelos segmentos pais.

<!-- slide -->

### Quando usar
- `layout` para navbars/sidebars/temas persistentes da seção.
- `template` quando precisa recomputar o wrapper a cada troca de rota (ex.: animação de página).
- `loading` para skeletons específicos daquela parte.
- `error` para capturar falhas daquela área sem derrubar o app.
- `not-found` para 404 específico.

<!-- slide -->

### Como implementar (rápido):
```txt
app/
  dashboard/
    layout.tsx
    loading.tsx
    error.tsx
    page.tsx
```
- 
<!-- slide -->

### Pegadinhas
- `layout` não re-renderiza por padrão; se precisa “resetar”, use `template`.
- `global-error.tsx` existe só na raiz e pega a app inteira.

<!-- slide -->

## Colocation (Arquivos Dentro de Rotas)

### O que é
Você pode colocar qualquer arquivo dentro dos segmentos do `app/` (ex.: `components/`, `utils/`, `lib/`) e eles não viram rota.

<!-- slide -->

### Por que existe
Manter o código perto de onde é usado sem risco de expor URL acidentalmente.

<!-- slide -->

### Regras-chave
- Uma pasta só “viabiliza” uma rota quando tem `page.tsx` (página) ou `route.ts` (endpoint).
- Mesmo com a rota pública, só o retorno de `page/route` vai para o cliente; os outros arquivos seguem internos.

<!-- slide -->

### Quando usar
Quase sempre — melhora a manutenção e evita pastas globais inchadas.

<!-- slide -->

### Como implementar:
```txt
app/
  dashboard/
    page.tsx
    components/
      Chart.tsx
    lib/
      getStats.ts
```
- 

<!-- slide -->

### Pegadinhas
Se você não usa colocation, só fique atento às convenções de nomes do Next para não colidir (mais em “pastas privadas”).

<!-- slide -->

## Pastas Privadas (_folder)

### O que é
Prefixar a pasta com underscore (`_`), ex.: `_internal/`, faz o Next ignorar essa pasta no roteamento (ela e os filhos ficam “fora” das rotas).

<!-- slide -->

### Por que existe
- Mesmo com colocation seguro, `_` ajuda a:
  - Separar lógica de UI da lógica de roteamento.
  - Padronizar organização interna no time/ecossistema.
  - Ordenar/filtrar pastas no editor.
  - Reduzir chance de conflito com futuras convenções do Next.

<!-- slide -->

### Quando usar
- Times grandes que querem disciplina visual (tudo interno com `_`).
- Libs internas por seção (ex.: `app/(admin)/_services/`).

<!-- slide -->

### Como implementar:
```txt
app/
  (admin)/
    _services/
      users.ts
    users/
      page.tsx
```
- 
<!-- slide -->

## Route Groups ((group))

<!-- slide -->

### O que é
- Pastas entre parênteses (ex.: `(marketing)`) organizam sem afetar a URL.

`app/(marketing)/about/page.tsx` → URL final é `/about`.

<!-- slide -->

### Por que existe
Criar seções com layouts, loadings e erros independentes, sem “sujar” a URL.

<!-- slide -->

### Casos de uso comuns e “como fazer”

<!-- slide -->

#### Organizar rotas sem mudar URL

**Quando**: separar por domínio/intent/time (marketing, shop, admin).

**Como**:
```tsx
app/
  (marketing)/
    layout.tsx
    about/page.tsx   // /about
  (shop)/
    layout.tsx
    products/page.tsx // /products
```
- 
<!-- slide -->

#### Múltiplos layouts no mesmo nível (inclui múltiplos “root layouts”)

**Quando**: seções com UI/experiência bem diferentes.

**Como**:
- Remova `app/layout.tsx`.
- Coloque `layout.tsx` dentro de cada group (com `<html>` e `<body>`).

```txt
app/
  (marketing)/
    layout.tsx  // contém <html> e <body>
    page.tsx
  (shop)/
    layout.tsx  // contém <html> e <body>
    page.tsx
```
- 
<!-- slide -->

#### Opt-in de layout para um subconjunto
**Quando**: só algumas rotas devem compartilhar um layout.

**Como**:
```tsx
app/
  (shop)/
    layout.tsx
    account/page.tsx   // usa layout de (shop)
    cart/page.tsx      // usa layout de (shop)
  checkout/page.tsx    // fora do group, NÃO usa o layout de (shop)
```
- 
<!-- slide -->

#### Loading skeleton específico
**Quando**: você quer `loading.tsx` apenas em uma página/seção.

**Como**:
```txt
app/
  dashboard/
    page.tsx
  (overview)/
    dashboard/
      loading.tsx  // aplica só a /dashboard/overview
      overview/page.tsx
```
- 
<!-- slide -->

### Pegadinhas gerais de groups

- Pastas entre parênteses somem da URL (bom!).

- Cada group pode ter seu próprio `layout.tsx`.

<!-- slide -->

## Pasta src/ (Opcional)

<!-- slide -->

### O que é

Você pode colocar o app inteiro dentro de `src/` (inclusive `app/`).

<!-- slide -->

### Por que existe
Separar código da aplicação (em `src/`) de configs na raiz (`next.config.js`, `tsconfig.json`, etc.).

<!-- slide -->

### Quando usar

Projetos médios/grandes ou times que preferem deixar a raiz “limpa”.

<!-- slide -->

### Como implementar:

```tsx
src/
  app/
    layout.tsx
    page.tsx
  components/
  lib/
next.config.js
tsconfig.json
```
- 
<!-- slide -->

## Três Estratégias de Organização de Projeto

<!-- slide -->

### Arquivos do projeto fora de app/
- **Ideia**: `app/` fica só para roteamento; componentes/libs/etc. moram em pastas compartilhadas na raiz do projeto.

<!-- slide -->

### Quando usar:

- Times que querem isolar completamente roteamento da implementação.

- Codebase legada migrando do Pages Router / outro monorepo de UI.

<!-- slide -->

### Vantagens:

- Separação clara entre rotas e código compartilhado.

- Reutilização consistente entre seções.

<!-- slide -->

### Trade-offs:

- Distância entre uso e definição (pode perder contexto local).

- Pastas globais tendem a crescer.

<!-- slide -->

### Exemplo:

```tsx
app/
  blog/
    page.tsx
  api/
    users/route.ts
components/
  Card.tsx
lib/
  fetcher.ts
styles/
  globals.css
```
- 

<!-- slide -->

### Arquivos do projeto em pastas de topo dentro de app/

- **Ideia**: tudo fica dentro de `app/` (ex.: `app/components`, `app/lib`), facilitando colocation por padrão.

<!-- slide -->

### Quando usar:

- Apps que valorizam proximidade e descoberta rápida.

- Equipes pequenas/médias que preferem um único “domínio” (`app/`).

<!-- slide -->

### Vantagens:

- Contexto perto das rotas.

- Fácil navegar e entender dependências.

<!-- slide -->

### Trade-offs:

- Seções muito grandes podem “poluir” `app/`.

- Risco de confundir pastas internas com segmentos (mitigue com `_`).

<!-- slide -->

**Exemplo**:
```tsx
app/
  components/
    Button.tsx
  lib/
    analytics.ts
  (site)/
    layout.tsx
    page.tsx
```
- 

<!-- slide -->

### Split por feature/rota (colocation por segmento)

- **Ideia**: código global fica no `app/` raiz; código específico vive dentro do segmento que usa.

<!-- slide -->

### Quando usar:

- Domínios bem separados (dashboard, billing, auth, marketing).

- Squads por feature (cada time “dona” do seu segmento).

<!-- slide -->

### Vantagens:

- Alta coesão por feature.

- Refactors e ownership mais simples.

<!-- slide -->

### Trade-offs:

- Pode surgir duplicação entre features (ex.: utilitários parecidos).

- Precisa disciplina para extrair o que for realmente compartilhado.

<!-- slide -->

### Exemplo:

```tsx
app/
  layout.tsx           // coisas globais
  components/          // componentes globais
    ThemeProvider.tsx
  dashboard/
    layout.tsx
    page.tsx
    components/
      Chart.tsx
    lib/
      getStats.ts
  billing/
    layout.tsx
    page.tsx
    components/
      InvoiceTable.tsx
    lib/
      fetchInvoices.ts
```
- 
<!-- slide -->

### Dicas Rápidas de Decisão

- **Time único, app pequeno/médio**: prefira colocation por segmento ou tudo dentro de `app/`.

- **Vários times, regras fortes de arquitetura**: fora de `app/` para isolar roteamento e impor limites.

- **Projetos grandes**: use `src/` para limpar a raiz e route groups para limitar layout/loading/erro por domínio.

<!-- slide -->

# Anti-patterns Comuns

- Criar pastas achando que viram rota: sem `page.tsx` ou `route.ts` não há rota.

- Colocar layout na raiz e também querer múltiplos root layouts: remova o `app/layout.tsx` e defina layouts por group.

- Jogar tudo em `components/` global: dificulta manutenção; prefira colocation por feature quando fizer sentido.

- Esquecer boundaries: `loading` e `error` por segmento melhoram UX e isolamento de falhas.