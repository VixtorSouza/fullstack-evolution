# 🗺️ Roadmap - Semana 1: TypeScript + Advanced Debugging

Este é o guia passo a passo para dominar a fundação da Semana 1, conforme os requisitos do seu plano *Fullstack Evolution*.

## 📍 Passo 1: A Base (Tipos e Coleções)
- [x] **Tipos Primitivos:** Entender e utilizar `string`, `number` e `boolean`.
- [x] **Tipos Especiais:** Compreender `void`, `null`, `undefined` e evitar o uso de `any`.
- [x] **Coleções Básicas:** Tipar arrays simples para guardar listas (ex: `string[]` ou `number[]`).

## 📍 Passo 2: Moldando Dados (O Coração do TS)
- [x] **Interfaces:** Criar moldes/contratos para formatar objetos (ex: criar uma entidade `Usuario`).
- [x] **Type Aliases (`type`):** Entender a diferença para Interfaces e criar *Union Types* (ex: `string | number`).
- [x] **Tipando Funções:** Declarar de forma estrita os tipos dos parâmetros recebidos e o tipo do retorno esperado das funções.

## 📍 Passo 3: Manipulação Avançada
- [ ] **Utility Types (`Partial`):** Transformar propriedades de uma interface existente em opcionais (Ideal para Updates).
- [ ] **Utility Types (`Pick`):** Escolher apenas algumas propriedades úteis de uma interface.
- [ ] **Utility Types (`Omit`):** Ocultar/omitir propriedades específicas de uma interface (ex: esconder a senha).

## 📍 Passo 4: Ferramental e Autonomia (Advanced Debugging)
- [ ] **VS Code Debugger:** Configurar o arquivo `.vscode/launch.json` para executar o TypeScript.
- [ ] **Breakpoints:** Praticar *Step Into* e *Step Over* para inspecionar o valor das variáveis em tempo de execução sem usar `console.log`.
- [ ] **Stack Trace:** Forçar um erro no código e aprender a rastreá-lo no terminal, lendo a trilha de execução de baixo para cima.

## 📍 Passo 5: O Chefão da Semana (Desafio Prático)
- [ ] **Construir um CRUD na Memória:** Criar funções puras de Create, Read, Update e Delete, guardando os dados em um Array tipado.
- [ ] **Regra de Ouro:** Refatorar tudo garantindo que o projeto não possui NENHUM tipo definido como `any`.
