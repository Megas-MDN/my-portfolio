# Portfólio

Eu criei um portfólio em React utilizando o sistema de componentização, dividindo os componentes, páginas, context e React icons. Na página de projetos, faço uma requisição na API de projetos do repositório anexado. A metodologia foi pensada para ser mobile first e oferecer uma melhor experiência para usuários de dispositivos móveis. Em cada card do projeto, é possível ver a demonstração do projeto e o link do GitHub. Este portfólio está em constante desenvolvimento, mas a aplicação ainda está no ar com o deploy realizado no GitHub Pages.

## Tecnologias

React 19, TypeScript, Vite, React Router, React Icons, Vitest + Testing Library.

## Rodando localmente

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # typecheck + build de produção em dist/
npm test          # testes
npm run lint      # lint
```

## Deploy

O deploy é automático: cada push na branch `main` executa lint, testes e build via GitHub Actions e publica o resultado no GitHub Pages (`.github/workflows/deploy.yml`).

## Apêndice

API do portifolio :: ` https://github.com/Megas-MDN/api-portfolio-v2`

## Demonstração

https://megas-mdn.github.io/my-portfolio/
![Port](https://i.imgur.com/DoBZ4KW.gif)
[Demo](https://i.imgur.com/DoBZ4KW.gifv)
