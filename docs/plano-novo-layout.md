# Plano: novo layout do portfólio

Protótipo: https://claude.ai/artifact/L8cbxL9CJ95je7PhR2ciYh (Dark PT, Light PT, Dark EN, Dark ES)

## Forma de trabalho

- Uma etapa por vez, com validação antes de seguir para a próxima.
- Commits, push, PRs e merge são feitos pela Tatieli. O Claude só altera arquivos locais.
- Sugestão: trabalhar em uma branch `feature/redesign`; a `main` só muda no final.

## Decisões

- Stack aprovada: Next.js, Tailwind CSS v4, shadcn/ui.
- Posicionamento: **Full Stack**.
- Não existe design system: ele será criado a partir do protótipo.
- Projetos: manter os 44.
- Menu recolhível no celular.
- Seção Sobre com o texto completo; hero com texto curto. Experiência: 10+ anos em front-end e 8 meses em back-end (dez/2026).
- Novo portfólio entra como projeto (45 no total). Cards com hover e animação, sem links.

## Stack

| Tema | Hoje | Novo |
|---|---|---|
| Base | Create React App | Next.js com páginas estáticas, na Vercel |
| Estilos | Bootstrap e SCSS | Tailwind CSS v4, tokens em variáveis CSS |
| Componentes | próprios, com classes Bootstrap | shadcn/ui (Radix) |
| Idiomas | só inglês | next-intl, rotas `/pt`, `/en`, `/es` |
| Temas | não tem | next-themes, escuro por padrão, lembra a escolha |
| Fontes e ícones | Open Sans, Bootstrap Icons | Inter, Space Grotesk, Lucide |
| Testes | Jest | Vitest, Testing Library, checagem de acessibilidade |

## Dados

Dados locais, sem API nem CMS:

```
src/content/projects.ts     id, título, imagem, empresa, tecnologias
src/content/skills.ts       skills (também há services.ts e social.ts)
messages/pt|en|es.json  textos, com descrições por id
```

TypeScript e um teste garantem que nenhum idioma fique com chave faltando.

## Design system

Tokens (do protótipo), definidos em `src/app/globals.css`:

| Token | Uso | Escuro | Claro |
|---|---|---|---|
| background | fundo | `#0B0B14` | `#FAFAFF` |
| card | superfície | `#14142A` | `#FFFFFF` |
| alt | fundo alternado | `#0F0F1E` | `#F1F1FB` |
| border | borda | `#3A3A5C` | `#B9B9D4` |
| input | borda de controle | `#8383AD` | `#6A6A92` |
| foreground | texto | `#F2F2FA` | `#14142A` |
| muted-foreground | texto secundário | `#B4B4CE` | `#4A4A68` |
| primary | destaque | `#7DB0FF` | `#1F5FD1` |
| highlight | destaque | `#BCA4FF` | `#6B3FD4` |
| primary-foreground | texto sobre destaque | `#0B0B14` | `#FFFFFF` |
| header | cabeçalho translúcido | `rgba(11,11,20,.88)` | `rgba(250,250,255,.9)` |

- Fontes: Space Grotesk (títulos), Inter (texto), monoespaçada do sistema (detalhes de código).
- Raios: 10, 12, 16 e pílula. Área de toque mínima: 44px.
- Componentes base: Button, Chip, Card, SectionHeader, ToggleGroup (idioma), ThemeToggle.
- Componentes do site: Header, Hero, CodeCard, ProjectCard, SkillGroup, ServiceCard, ContactCard, Footer, Logo (pato).

## Etapas

- [x] **0. Base:** projeto Next, Tailwind, lint, testes e configuração da Vercel.
- [x] **1. Design system:** tokens, dois temas, fontes e componentes base.
- [x] **2. Conteúdo e idiomas:** migrar dados, extrair textos do protótipo, criar rotas.
- [x] **3. Seções:** header e hero, projetos (6 por vez, com contador), skills, serviços, contato, rodapé.
- [x] **4. Acabamento:** responsivo, "reduzir movimento", acessibilidade, meta tags e imagem de compartilhamento por idioma.
- [x] **5. Virada:** remover Bootstrap, SCSS, GSAP, axios, Heroicons e `postcss.config.ts` antigo; atualizar README.

## Conteúdo a ajustar (etapa 2)

- **Full Stack:** o texto do hero ainda diz "front-end" nos três idiomas, e a lista de skills não tem Python nem Next.js. Revisar os dois.
- **8 projetos fora do protótipo** (os dois SOMMER, New Móveis, Tartoni, Garmin, Minha Favorita, Educar, Glauccio Dutra): escrever as descrições em PT e ES.
- Trocar "FIERS" por "FIERGS" e "Sansung" por "Samsung".
- Conferir as tags que divergem do código (ex.: Donna Walk Run e Colcci SPFW).
- Imagens dos projetos: usar as de `src/assets/img/customers` (o protótipo só tem espaços reservados).

## Observações

- O código antigo (CRA e Bootstrap), incluindo `customers-imgs` (132 MB), foi removido na etapa 5. Continua no histórico do git e na `main` até o merge.
