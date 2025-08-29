# Landing Page da Equipe (Portfólio)

Projeto de landing page para apresentar **uma equipe com 3 integrantes**, suas **skills** e **projetos**, incluindo **interatividade com JavaScript** e boas práticas de **responsividade**, **acessibilidade** e **SEO**.

## ✅ Escopo & Requisitos Atendidos

- **Seções**: Hero, Sobre a equipe, Skills/Stacks, Projetos, Contato e Footer.
- **Responsividade**: Layout mobile-first, com breakpoints para tablets e desktop.
- **Acessibilidade**: HTML semântico, alt em imagens, _skip-link_, foco visível, ARIA no modal e no menu.
- **Performance mínima**: Imagens locais otimizadas (placeholders), `loading="lazy"`, sem bibliotecas externas.
- **SEO básico**: `title`, `meta description`, favicon e _Open Graph_.
- **JavaScript (mínimo 2 interações)**:
  - Menu hambúrguer com abertura/fechamento (mobile);
  - **Validação** do formulário (nome completo, e-mail válido, mensagem mínima);
  - Modal/Lightbox de projeto (abrir/fechar com `Esc` e overlay);
  - Scroll suave e **scroll spy** (destaque do link ativo);
  - Botão **Voltar ao topo** com animação.
- **Organização**: Convenção de classes consistente, CSS com tokens (variáveis), comentários pontuais, pastas por tipo.

## 🗂️ Estrutura de Pastas

```
landing-equipe-portfolio/
├─ assets/
│  ├─ icons/
│  │  ├─ favicon.png
│  │  └─ favicon.ico
│  └─ img/
│     ├─ project-1.jpg
│     ├─ project-2.jpg
│     ├─ project-3.jpg
│     ├─ team-1.jpg
│     ├─ team-2.jpg
│     └─ team-3.jpg
├─ css/
│  └─ styles.css
├─ js/
│  └─ main.js
├─ index.html
└─ README.md
```

## 🚀 Como executar

1. Baixe o repositório (ou o `.zip` fornecido).
2. Abra o arquivo **`index.html`** no navegador (duplo-clique).
   - Alternativamente, sirva com um servidor estático para melhor experiência de rota de hash:
     - Python 3: `python -m http.server 8000`
     - Node: `npx serve .`

## ✏️ Personalização rápida

- **Nomes/descrições**: edite os cards da seção **Sobre** e os dados do **projectData** no `js/main.js`.
- **Cores/tema**: ajuste os _tokens_ no `:root` do `css/styles.css`.
- **Links reais**: substitua os `href="#"` dos projetos e redes sociais.

## 👥 Colaboração & Git

- Crie um repositório público no GitHub: `landing-equipe-portfolio`.
- Cada integrante deve realizar **commits próprios** (ex.: `feat: seção projetos`, `style: paleta de cores`, `fix: validação de e-mail`).

## 🧪 Checklist de avaliação

- [x] Estrutura semântica HTML5
- [x] Layout responsivo (mobile, tablet e desktop)
- [x] Acessibilidade básica e foco visível
- [x] SEO básico e favicon
- [x] Pelo menos 2 interações JS (implementadas 5)
- [x] Código organizado, classes claras, pastas por tipo
- [x] README com instruções

---

Feito com ❤️ pela **Equipe Orion**.


## 👤 Estrutura por integrante
Cada integrante possui:
- **Sobre** (mini bio + foto),
- **Skills** (lista por pessoa),
- **Projetos** (pelo menos 1 card com modal),
- **Redes sociais** (links de GitHub/LinkedIn/E-mail).

Além disso, há:
- **Sobre geral** com o nome da equipe,
- **Contato geral** (formulário validado em JS).
