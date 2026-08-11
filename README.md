# Portfólio — Beatriz

Portfólio pessoal (somente frontend), construído com React + Vite + Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Como gerar a versão de produção

```bash
npm run build
```

Os arquivos finais ficam em `dist/`, prontos para publicar em qualquer
hospedagem estática (Vercel, Netlify, GitHub Pages, etc).

## Onde editar o conteúdo

Todo o texto, links e projetos ficam centralizados em:

```
src/data/profile.js
```

Edite ali para trocar nome, e-mail, links de GitHub/LinkedIn e a lista de
projetos — não é necessário mexer nos componentes.

## Estrutura

```
src/
  components/   componentes de cada seção (Hero, Sobre, Stack, Projetos...)
  data/         conteúdo do portfólio (profile.js)
  hooks/        hook de animação ao rolar a página (useReveal)
  App.jsx       monta as seções na ordem final
  index.css     tokens de cor/tipografia e estilos globais
```

## Stack

- React 19 + Vite
- Tailwind CSS
- lucide-react (ícones)
