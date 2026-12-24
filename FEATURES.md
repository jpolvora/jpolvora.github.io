# Histórico de Features - Jone Polvora Portfolio
<!-- last-updated: 2026-12-24 -->

Este documento lista e descreve todas as funcionalidades, otimizações e integrações adicionadas ao portfólio profissional de Jone Pólvora.

---

## 🚀 Lista de Features Implementadas

### 1. Visual e Layout Premium (UI/UX)
- **Design System com Suporte Dark & Light Theme**: Paleta adaptativa com alternador dinâmico de tema (Dark padrão / Light) persistido em `localStorage` e integrado a `prefers-color-scheme`.
- **Malha e Glows Sutis de Fundo**: Efeitos de iluminação radial (`.bg-glow`) e malha quadriculada suave (`.bg-grid`) criando uma experiência imersiva sem comprometer a performance.
- **Tipografia Moderna**: Fontes `Outfit` (para títulos e destaque de autoridade) e `Plus Jakarta Sans` (para corpo e leitura fluida) via Google Fonts.
- **Cards com Glassmorphism**: Bordas semitransparentes, sombras suaves e efeito de desfoque de fundo (`backdrop-filter`) para uma estética moderna de alta qualidade.
- **Seção "Como eu ajudo" (`#services`)**: Grid de 4 pilares de consultoria e engenharia (Arquitetura de IA & Sistemas Agênticos, Software sob Medida .NET/React, Plataforma CI/CD/Cloud, Consultoria Técnica & Mentoria) com ícones lineares e bullet ticks.
- **Card de Resumo do Currículo na Home (`#experience`)**: substituiu a linha do tempo nominal por empresas por um card amplo de resumo (posicionamento, métricas reais, chips de tipos de projeto) com CTA direto para `curriculo.html` e remoção de `worksFor` no JSON-LD da página principal.
- **Stack Técnica Categorizada (`#skills`)**: 8 blocos de especialidades arquiteturais (IA/Agentic, Backend, Frontend, Arquitetura, Bancos de Dados, DevOps/Cloud, Mensageria, Testes/Qualidade) mais módulo integrado de Formação e Certificações.
- **Efeitos de Hover Dinâmicos**: Micro-animações e glows aplicados nos links de navegação, cards de projetos, botões de ação e tags.

### 2. Navegação Inteligente e Arquitetura de CTA
- **Sticky Navbar (`site-head`)**: Cabeçalho fixo no topo com logo JP, navegação por âncoras (`#services`, `#focus`, `#work`, `#experience`, `#skills`, `#writing`), alternador de tema claro/escuro, seletor de idiomas e botão de ação rápido para o **Currículo**.
- **Hero com 3 Ações de Conversão**: Botões estratégicos para diferentes perfis de visitantes: `Falar sobre um projeto` (CTA primário), `Ver projetos` (Ghost button) e `Currículo` (Ghost button).
- **Indicador de Status Pulsante**: Badge dinâmico `● Disponível para consultoria e projetos` com animação radar glow.
- **Card Dedicado de Conversão (`#contact`)**: Seção de fechamento de alta visibilidade antes do rodapé com botões de contato direto para E-mail, LinkedIn, GitHub e endereço de e-mail clicável.
- **Scroll Suave (Anchor Jumps)**: Transições e rolagem suaves configuradas via `scroll-behavior: smooth` ao clicar nas âncoras da navbar.
- **Botão Flutuante Voltar ao Topo**: Botão dinâmico na extremidade inferior direita que surge após rolar 350px de página e retorna o usuário ao cabeçalho suavemente no clique.

### 3. Showcase Dinâmico de Projetos & Catálogo Colapsável
- **Vitrine Open Source Curada (`#focus`)**: Espelha os repositórios fixados no perfil do GitHub, na ordem dos pins (excluindo o próprio `jpolvora.github.io`), renderizados dinamicamente por `app.js` a partir de `pinnedProjects` em `projects.json`, com fallback estático idêntico no HTML. Chips temáticos por projeto (*Homelab Orchestration*, *Spec-Driven Framework*, *Agent Memory / MCP*, *Multi-Agent Code Review*, *Spec-Driven Pipeline*).
- **Catálogo de Repositórios Colapsável (`#work`)**: Exibição inicial dos primeiros 12 repositórios públicos com botão expansor *"Ver todos os repositórios"* para manter a página scannable sem sobrecarregar a rolagem.
- **Busca em Tempo Real**: Filtro de pesquisa de texto instantâneo que varre títulos, descrições e tópicos dos repositórios.
- **Facetas de Filtro com Contadores**: Botões de tecnologia com contadores em tempo real gerados dinamicamente (`Todos 44`, `JavaScript 12`, `C# 10`, etc.).
- **Métricas de Engajamento**: Exibição da contagem de estrelas de repositórios relevantes com ícones estilizados.
- **Links Rápidos & Live Demo**: Ícones dinâmicos de redirecionamento para o código no GitHub e sites ao vivo / demonstrações.

### 4. Dashboards de Métricas
- **Estatísticas Agregadas no Hero**: Contadores em destaque exibindo anos em TI (20+), anos em software (15+), total de repositórios públicos (44) e idiomas de trabalho (3).
- **Distribuição de Linguagens**: Gráfico em barra e legenda dinâmica colorida exibindo o percentual de tecnologias utilizadas em todo o ecossistema público do usuário.

### 5. Integração de Perfil Profissional & Publicações
- **Destaque do Blog WordPress**: Banner especial com gradiente exclusivo convidando para o blog `jpolvora.wordpress.com`.
- **Artigos & Publicações**: Lista de links estruturada para publicações no LinkedIn focadas em AI Engineering, Spec-Driven Development e arquitetura contextual.

### 6. Otimização para Google SEO
- **Structured Data JSON-LD (Schema.org)**: Objeto de marcação estruturada `Person` embutido no HTML contendo cargos, URLs, mídias sociais, endereço postal, organização (`worksFor: 7Focus Consultoria`), idiomas (`knowsLanguage`) e catálogo completo de competências em `knowsAbout`.
- **Tags Hreflang e Alternates Multilíngues**: Configuração de links canônicos e tags `rel="alternate"` para indexação de páginas em PT, EN e ES.
- **Meta Tags Avançadas**: Inclusão de tags Open Graph e Twitter Cards para formatação de cards de pré-visualização ao compartilhar o link.
- **Sitemap & Robots.txt**: Arquivos `sitemap.xml` para indexação completa e `robots.txt` orientando mecanismos de busca.

### 7. Infraestrutura de Atualização Automatizada
- **Cache-Busting v3.8**: Parâmetros de versão (`?v=3.8` em `i18n.js` — detecção de idioma prioriza `pt` para fusos horários do Brasil; `?v=3.7` em `translations.json`; `?v=3.2` em `style.css`; `?v=3.4` em `app.js`) indexados aos scripts e estilos para evitar carregamento de visual quebrado por cache de navegador antigo.
- **Deploy GitHub Pages**: Publicação automática a partir da branch `main` com arquivo `.nojekyll`.
- **Script de Automação (`update.js`)**: Script integrado no Node (`npm run update` / `npm run sync`) que scaneia a conta do usuário via GitHub CLI, enriquece metadados, atualiza `projects.json`, sincroniza `sitemap.xml` e regenera o PDF. A busca de pins (`fetchPinnedRepos`) usa aspas simples na query GraphQL para o shell não expandir `$login` — com aspas duplas a query falhava, retornava lista vazia e era mascarada por uma lista fixa de projetos; os pins agora vêm reais do perfil, na ordem exibida.
- **Gerador de PDF Automatizado (`scripts/generate-pdf.js`)**: Script que utiliza Chrome/Edge headless para gerar `curriculo-jone-polvora.pdf` em alta resolução diretamente do HTML (`npm run generate-pdf`).

### 8. Internacionalização (i18n)
- **Três idiomas completos**: Português (pt-BR, padrão), Inglês (en) e Espanhol (es).
- **Seletor de idioma integrado na navbar**: Botões PT / EN / ES no canto superior direito, com estado ativo destacado.
- **Detecção automática**: Prioriza preferência salva (`localStorage`), depois fuso horário do Brasil (default `pt` mesmo com navegador em inglês), depois idiomas do navegador (`navigator.languages`), com fallback para `pt`.
- **Arquitetura Reativa**: `i18n.js` carrega `translations.json?v=3.7`, expõe `window.t()` e dispara eventos `i18n:ready` / `i18n:changed`.
- **HTML estático & Conteúdo dinâmico**: Atributos `data-i18n="chave"` em todas as seções (Serviços, Trajetória, Stack, Contato, etc.) e re-renderização client-side no `app.js`.

### 9. Página Dedicada de Currículo (`curriculo.html`) — versão pública/aberta estilo LinkedIn
- **Layout de perfil LinkedIn**: capa em gradiente + avatar sobreposto, nome, posicionamento (`Senior Product Engineer | C#/.NET & React | Agentes de IA, Microsserviços e Azure | Remoto`), subtítulo orientado a entrega de ponta a ponta e engenharia agêntica verificável, localização/contatos, selo de disponibilidade (remoto sênior no Brasil + consultoria/projetos de escopo fechado) e botões de ação em cards `.li-card` (CSS inline isolado na página, `style.css` compartilhado intacto).
- **Versão pública sem nomes de empresas ou clientes**: histórico estruturado por **Tipos de projeto e o que eu entrego** (Projetos AI-First do zero, Plataformas SaaS críticas de grande escala, Consultoria e produtos sob medida em paralelo, SaaS global multi-lojas, E-commerce/ingressos/pagamentos e Desenvolvimento web sob medida), sem mencionar empregadores, clientes ou o termo "legado", e sem `worksFor` no JSON-LD.
- **Métricas reais e verificadas**: faixa de 5 números reais no bloco Sobre (`20+` anos em TI, `15+` anos construindo software, `3` projetos AI-First entregues do zero no prazo, `~30%` de redução de custos no Azure em plataforma SaaS e `112` repositórios públicos no GitHub).
- **Competências e Open Source atualizados**: chips incluindo ABP Framework, .NET MAUI, API Gateway (YARP), Strangler Fig, orquestração de workflow com agentes de IA, gerenciamento de contexto, Human-in-the-Loop, checagens de segurança em pipeline, Branching Model e Spring Boot; vitrine Open Source com `spec-driven-workflow (sdw-skills)` em destaque como projeto principal (17 skills `sdw-*`, 8 etapas, zero dependências de runtime), `spec-memo`, `agentic-code-reviewers` e `workflow-skills` citado como antecessor.
- **Formação, Certificações e CTA**: formação alinhada como "Superior incompleto" com certificações Azure (LinkedIn Learning) e Coodesh; CTA final com e-mail, LinkedIn, GitHub, Blog e menção a artigos sobre AI Engineering e Spec-Driven Development.
- **i18n completo pt/en/es**: todo o texto visível usa chaves dedicadas `cv.*`/`resume.*` nos três idiomas de `translations.json` (`?v=3.6`), mantendo `index.html` intacto; o script inline restaura `<title>`, `description`, Open Graph e Twitter Cards do currículo nos eventos `i18n:ready`/`i18n:changed`.
- **Suporte para Impressão e PDF**: `@media print` dedicado (fundo branco, botões/nav ocultos, cards sem quebra interna) permitindo imprimir/exportar em PDF direto pelo navegador (`Ctrl+P`).
- **Privacidade Sanitizada**: Exclusão estrita de dados sensíveis (sem CPF, sem telefone, sem endereços privados e sem nomes de empresas/clientes), mantendo apenas canais públicos autorizados.

### 10. Página A/B de Teste (`page2.html`) — variante isolada com link no rodapé da página atual
- **Isolamento da variante**: a home atual só ganhou o link de rodapé para a versão alternativa (`footer.altVersion` em pt/en/es), a barra superior central "Confira a nova versão!" (`topbar.newVersion` → `page2.html`, classes `.topbar` em `style.css`) e o cache-busting `v=3.4` (`style.css?v=3.1`); todo o resto da experiência nova vive em assets próprios — `page2.html` + `page2.js` + `i18n-page2.js` + `translations-page2.json` (215 chaves × pt/en/es, assets `?v=1.0`) + CSS inline específico, com `noindex` enquanto estiver em teste.
- **Hero orientado a resultado/ROI**: headline "transformando sistemas complexos em produtos confiáveis", pill dual (vagas Sênior/Arquitetura & sprints freelance), CTAs "Agendar chamada técnica" → cases → currículo; meta/OG/Twitter/JSON-LD atualizados apenas na variante.
- **How I Help dual-track (`#services`)**: substitui os 4 pilares por 2 trilhas (times de produto — Sênior/Tech Lead/Arquiteto; fundadores/agências/negócios — freelance & consultoria), com foco em redução de retrabalho/risco.
- **Cases (`#cases`)**: 3 cards Problema → Movimento → Resultado (engenharia agêntica spec-driven; microsserviços SaaS Azure/AKS; modernização de legado/pagamentos), sem métricas inventadas.
- **Ofertas de escopo fechado (`#offers`)**: Auditoria de arquitetura/codebase, Sprint de feature/API/automação e Enablement de IA. Preço/prazo não inventados — fechados na chamada de escopo; CTAs pré-selecionam o tipo de demanda no formulário.
- **Formulário de inquiry (`#contact`)**: nome, tipo de demanda, prazo/orçamento/objetivo e mensagem montam um `mailto:` pré-preenchido (sem backend no GitHub Pages); botões diretos de e-mail/LinkedIn/GitHub mantidos.
- **Correção do estado vazio dos repositórios**: grid pré-renderizado com os 12 primeiros repos de `projects.json` (funciona sem JS), guardas `dataLoaded` em `page2.js` (nenhum render antes da carga), catch que preserva o fallback + aviso discreto, botão "Limpar busca e filtros", campos escapados contra HTML injetado e correção `[hidden]` (`.empty{display:flex}` sobrepunha o atributo `hidden` e exibia "Nenhum projeto encontrado" já no primeiro paint). Chaves ausentes `work.noProjects*`/`footer.location` corrigidas na variante.
- **Estados vazios sob demanda**: as mensagens de "nenhum projeto" e de erro de carga só entram no DOM quando realmente ocorrem (populadas por `page2.js` via `setRepoEmptyVisible`); em falha de rede com fallback exibido, nenhum banner é levantado. Rodapé pré-preenche a data do último sync de `projects.json` em vez do placeholder "-".
