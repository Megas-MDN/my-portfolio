# Portfólio

Portfólio em página única com visual de caderno escuro e um mapa pontilhado em WebGL que acompanha a rolagem e conta minha carreira: cada experiência é um arco saindo de Cabo Frio até a cidade do time. Disponível em inglês e português. Os projetos exibidos ficam no arquivo `src/data/projects.json`. A metodologia foi pensada para ser mobile first e oferecer uma melhor experiência para usuários de dispositivos móveis. Em cada card do projeto, é possível ver a demonstração do projeto e o link do GitHub. Este portfólio está em constante desenvolvimento, mas a aplicação ainda está no ar com o deploy realizado no GitHub Pages.

## Tecnologias

React 19, TypeScript, Vite, three.js, GSAP, Lenis, React Icons, Vitest + Testing Library. Mapa: Natural Earth (domínio público).

## Rodando localmente

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # typecheck + build de produção em dist/
npm test          # testes
npm run lint      # lint
```

## Editando o conteúdo

- **Projetos:** `src/data/projects.json` — `title`, `text` (`{ en, pt }`), `imgsrc`, `view`, `source` e `featured: true` para virar destaque.
- **Experiências:** `src/data/experience.ts` (ordem cronológica). O arco no mapa é criado automaticamente.
- **Métricas, skills, formação e contatos:** `src/data/profile.ts`.
- **Textos da interface:** `src/i18n/en.ts` e `src/i18n/pt.ts`.
- **CV:** `public/cv/Melquisedeque-Nascimento-CV.pdf`.

## Deploy

O deploy é automático: cada push na branch `main` executa lint, testes e build via GitHub Actions e publica o resultado no GitHub Pages (`.github/workflows/deploy.yml`).

## Demonstração

https://megas-mdn.github.io/my-portfolio/
![Port](https://i.imgur.com/DoBZ4KW.gif)
[Demo](https://i.imgur.com/DoBZ4KW.gifv)
