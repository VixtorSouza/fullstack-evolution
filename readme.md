# 🚀 Fullstack Evolution: Software Engineering & Cloud Blueprint

> **"Trocar o 'eu acho' pelo 'eu tenho certeza'"** — O manual definitivo do Engenheiro de Software focado em bases sólidas, arquitetura resiliente, automação extrema e entrega de valor real.

Este repositório centraliza e documenta a execução prática do meu plano estratégico de 14 semanas. O objetivo principal é consolidar uma fundação técnica inabalável em engenharia de software *end-to-end*, integrando práticas avançadas de desenvolvimento com a minha certificação **AWS Certified Developer - Associate (DVA-C02)**, gerando autonomia absoluta para arquitetar, testar, debugar e colocar sistemas robustos no mundo real.

---

## 🎯 Meta do Ciclo (14 Semanas)
Construir uma base técnica de elite em engenharia fullstack — dominando TypeScript estrito, algoritmos eficientes ($O(\log n)$), padrões estruturais (SOLID), frameworks profissionais (NestJS/Next.js), bancos de dados relacionais e otimização de consultas, testes automatizados e empacotamento/deploy automatizado em nuvem (Docker + AWS) via pipelines de CI/CD.

### 🏆 Entregável Final
**1 Projeto Fullstack Completo e Escalável:** Uma plataforma moderna com backend em **NestJS**, ORM **Prisma**, banco de dados **PostgreSQL** (com indexação avançada), frontend componentizado em **Next.js** (Tailwind + Shadcn/UI), cobertura completa de testes unitários com **Jest**, conteinerizada com **Docker/Docker Compose**, e com deploy totalmente automatizado na **AWS** via **GitHub Actions**.

---

## ⚡ Regras de Ouro do Ciclo

1. 🏋️ **LeetCode como Academia:** Prática diária obrigatória (mínimo 30 minutos, 1 problema *Easy*) focada na tag de estruturas de dados e Big O ($O(1)$, $O(n)$, $O(\log n)$). Trilha: `Array` ➡️ `String` ➡️ `HashMap`.
2. 🔍 **A Regra dos 15 Minutos de Debugging:** Proibido pedir socorro para IA ou terceiros direto quando o código quebrar. O processo exige 15 minutos de investigação solo seguindo o protocolo: *Ler o erro ➡️ Console.log estratégico ➡️ Breakpoint com Step Into ➡️ Isolamento de blocos*. A IA entra após isso como um *Senior Code Reviewer* ou para explicar os fundamentos de baixo nível.
3. ☁️ **Mindset Cloud Conceitual:** Dedicar 20 minutos diários conectando o que está sendo construído localmente com a infraestrutura em nuvem real (Como isso escala na AWS/GCP? Qual o impacto financeiro e arquitetural?).

---

## 📋 Cronograma e Progresso das Fases

### 🟢 Mês 1: Fundamentos e TypeScript Estrito
**Meta da Fase:** Sair do código implícito para a tipagem estrita e domínio de estruturas de dados na memória.
- [ ] **Semana 1: TypeScript + Advanced Debugging**
  - **Foco:** Interfaces, Types, Utility Types (`Partial`, `Pick`, `Omit`), Stack trace e breakpoints no VS Code.
  - **Prática:** Reescrever um CRUD do zero em TS sem usar `any`.
- [ ] **Semana 2: Estruturas de Dados + Lógica de Programação**
  - **Foco:** Arrays, Sets, Maps (HashMap) e análise de complexidade computacional (Big O básico).
  - **Prática:** Implementar um cache nativo simples usando `Map()`; exercícios diários de manipulação de dados (reduce, Maps).
- [ ] **Semana 3: Algoritmos de Busca + Início do LeetCode**
  - **Foco:** Linear vs Binary Search; entender por que a busca binária é $O(\log n)$.
  - **Prática:** Algoritmo de Busca Binária no projeto prático; início do LeetCode (1 *Easy*/dia).
- [ ] **Semana 4: Princípios SOLID + Refatoração Avançada**
  - **Foco:** Foco cirúrgico em *Single Responsibility (S)* e *Dependency Injection (D)*. Arquitetura em camadas (`controllers/` ➡️ `use-cases/` ➡️ `repositories/`).
  - **Prática:** Isolar regras de negócio dos controladores e injetar repositórios por parâmetro.

### 🔵 Mês 2: Backend Profissional e Engenharia de Dados
**Meta da Fase:** Romper o ciclo de receio com bancos de dados e dominar ferramentas corporativas altamente escaláveis.
- [ ] **Semana 5: NestJS + Conceitos de Computação em Nuvem**
  - **Foco:** Módulos, Providers, Controllers (SOLID na prática). Conceitos de Cloud: Containers vs Serverless vs VM (EC2, Lambda, Cloud Run, VPC, subnets).
  - **Prática:** Migração completa de um backend Express para a estrutura escalável do NestJS.
- [ ] **Semana 6: Banco de Dados: Fundamentos, PostgreSQL e Prisma ORM**
  - **Foco:** Modelagem relacional, chaves primárias/estrangeiras e manipulação de dados via Prisma ORM de forma limpa.
  - **Prática:** Instalação local do Postgres + Prisma, criação de esquemas relacionados (1:N) e CRUD completo.
- [ ] **Semana 7: Queries Complexas, Relacionamentos e Indexação Avançada** ⬅️ *[Foco Atual]*
  - **Foco:** Relacionamentos N:N, JOINs e Indexação (B-Tree). Entender a transição de performance de um scan de tabela $O(n)$ para uma busca indexada $O(\log n)$.
  - **Prática:** Adicionar tabelas complexas (Categorias/Tags); otimização de consultas com filtros e ordenação; criação de índices específicos; escrita de 3 queries em SQL nativo puro.
- [ ] **Semana 8: Testes Automatizados (Jest + TDD)**
  - **Foco:** Automação de testes e ciclo TDD (*Red, Green, Refactor*).
  - **Prática:** Testes unitários com Jest aplicados a casos de uso do NestJS (validações, regras de negócio falhas, fluxos alternativos).

### 🟡 Mês 3: Segurança, Frontend e Integração de Sistemas
**Meta da Fase:** Proteger a API a nível de produção e construir uma interface fluida, rápida e componentizada.
- [ ] **Semana 9: Segurança Avançada + Error Handling Global**
  - **Foco:** Middlewares, Exception Filters no NestJS, Helmet.js (proteção contra XSS/clickjacking) e Rate Limiting.
  - **Prática:** Implementação de classe personalizada de erros (`AppError`), autenticação robusta via JWT e limitação de requisições no login.
- [ ] **Semana 10: Fundamentos do React com TypeScript**
  - **Foco:** Componentes, Props, Gerenciamento de Estado (`useState`) e Efeitos de Ciclo de Vida (`useEffect`).
  - **Prática:** Interface limpa consumindo os primeiros endpoints da API NestJS.
- [ ] **Semana 11: Estado Avançado, Consumo de APIs e Rotas**
  - **Foco:** Axios/Fetch, Context API para gerenciamento global, tratamentos visuais de Loading/Error e React Router.
  - **Prática:** Acoplamento completo do frontend com todas as rotas protegidas por JWT.
- [ ] **Semana 12: Next.js (App Router) + Componentização com Shadcn/UI**
  - **Foco:** Server vs Client Components, Tailwind CSS, Shadcn/UI e conceitos de Atomic Design.
  - **Prática:** Migração do ecossistema para Next.js, estruturando componentes reutilizáveis e modulares.

### 🔴 Semanas Finais: Docker, Cloud e Automação CI/CD
**Meta da Fase:** Empacotar a aplicação em ambiente isolado e orquestrar o deploy contínuo em produção na nuvem.
- [ ] **Semana 13: Docker + Docker Compose**
  - **Foco:** Criação de imagens eficientes, gerenciamento de containers, isolamento de redes internas e persistência de dados via volumes.
  - **Prática:** Escrita do `Dockerfile` da API NestJS e um `docker-compose.yml` orquestrando a API, PostgreSQL e Redis.
- [ ] **Semana 14: Deploy na AWS + CI/CD Pipelines (GitHub Actions)**
  - **Foco:** Infraestrutura como código/deploy em nuvem (ECS/Fargate ou Lambda + API Gateway), banco gerenciado com AWS RDS e esteiras automatizadas de CI/CD.
  - **Prática:** Setup do GitHub Actions (testes automatizados a cada push ➡️ deploy automático na AWS apenas se os testes passarem); documentação completa da arquitetura do ecossistema.

---

## 🎯 Rituais de Execução e Consistência

- ⏰ **Diário (20h):** Revisão do dia, preenchimento do progresso e definição das 3 micro-tarefas prioritárias para o dia seguinte (Princípio dos 3Ps).
- 📋 **Sexta-feira (17h):** Validação semanal dos marcos atingidos. Análise de impedimentos, contagem de problemas resolvidos no LeetCode, aplicação prática dos conceitos nos projetos profissionais e revisão de logs/debugger.
- 🎯 **Checkpoint Mensal (Última Sexta do Mês):** Revisão geral dos entregáveis da fase, balanço de horas líquidas de estudo e retrospectiva de evolução pessoal e de mentalidade.

---

## 🧠 Filosofia de Engenharia e Negócios
Este repositório não é um bloco de notas de estudos passivos; é um **laboratório de engenharia de valor**. Cada funcionalidade construída visa a eficiência máxima de recursos (economia de infraestrutura em nuvem, algoritmos otimizados), alta propriedade intelectual, e a capacidade de ser empacotada como uma solução autônoma capaz de resolver problemas reais de empresas e pequenos negócios no mercado.

---
*Blueprint desenvolvido por Vitor Souza. Focado na execução, resiliência e engenharia de elite.*