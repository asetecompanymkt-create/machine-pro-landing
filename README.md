# Machine-Pro — Landing Page (Vite + React + TS)

Landing de conversão (WhatsApp) para **elevadores automotivos** e **alinhadores 3D** da Machine-Pro.
Projeto **Vite + React + TypeScript** — pronto para o Lovable (via GitHub) ou qualquer host.

## Rodar local
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera /dist (estático)
npm run preview  # serve o build
```

## Estrutura
```
index.html              # entry do Vite (head: SEO, fontes, JSON-LD) + <div id="root">
src/
  main.tsx              # monta o React + importa o CSS
  App.tsx               # injeta o markup da landing e inicia o comportamento
  landing.ts            # reveal, vídeos clique-pra-tocar, flutuação dos cards, tracking WhatsApp
  landingHtml.ts        # markup da landing (idêntico ao site validado)
  styles.css            # estilos (tokens + componentes, mobile-first)
public/
  assets/               # logo.png, imagens .webp, vídeos .mp4 + posters .jpg
  site.webmanifest, robots.txt, sitemap.xml
```

## Editar conteúdo
- Copy/markup: `src/landingHtml.ts`.
- Estilos/cores/fontes: `src/styles.css` (tokens em `:root`).
- WhatsApp: buscar `5547988839176`. Telefone: `(47) 3180-0081`.
- Comportamento/animações: `src/landing.ts`.

## Subir no Lovable
1. Suba este projeto para um repositório no GitHub.
2. No Lovable, conecte o repositório (GitHub sync). Ele builda com Vite e hospeda.
3. Os assets já estão em `public/assets`.

> Observação: o markup vem como um bloco em `landingHtml.ts` (fidelidade 1:1 com o
> site validado). Para editar por prompt no Lovable de forma granular, depois dá
> para componentizar seção a seção em React.
