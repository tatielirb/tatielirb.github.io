# Portfólio Tatieli Ramos Bento

Site em português, inglês e espanhol, com tema claro e escuro: https://www.tatielirb.com.br

## Tecnologias

- [Next.js](https://nextjs.org/) com páginas estáticas, [React](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/), componentes no padrão [shadcn/ui](https://ui.shadcn.com/) sobre [Radix](https://www.radix-ui.com/)
- [next-intl](https://next-intl.dev/) (idiomas) e [next-themes](https://github.com/pacocoursey/next-themes) (temas)
- [Lucide](https://lucide.dev/) (ícones)
- [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/)
- Deploy na [Vercel](https://vercel.com/)

## Como rodar

Precisa de Node.js 20.9 ou superior.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run build` | gera a versão de produção |
| `npm run start` | serve a versão gerada |
| `npm run lint` | ESLint |
| `npm run typecheck` | checagem de tipos |
| `npm test` | testes uma vez |
| `npm run test:watch` | testes em modo contínuo |

## Estrutura

```
messages/            textos em pt, en e es
public/projects/     imagens dos projetos
src/app/             rotas, metadados, imagem de compartilhamento e sitemap
src/components/ui/   componentes base do design system
src/components/      cabeçalho, rodapé e seções
src/content/         projetos, skills, serviços e links
src/i18n/            configuração dos idiomas
src/test/            testes
```

## Como editar o conteúdo

- **Textos:** edite os três arquivos em `messages/`. Os testes falham se faltar uma chave em algum idioma.
- **Novo projeto:** coloque a imagem em `public/projects/`, adicione o item em `src/content/projects.ts` e o subtítulo, com o mesmo `id`, em `projects.items` nos três idiomas. Atualize o total de projetos nos testes.
- **Cores e fontes:** os tokens dos dois temas ficam em `src/app/globals.css`.
