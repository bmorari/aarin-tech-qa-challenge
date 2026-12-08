# EBAC Shop — Desafio Técnico de QA

Automação E2E da jornada de compra da EBAC Shop usando Playwright e TypeScript.

**Repositório:** https://github.com/bmorari/aarin-tech-qa-challenge  
**Aplicação:** http://lojaebac.ebaconline.art.br/

## Stack

- Playwright
- TypeScript
- Node.js
- Chromium
- GitHub Actions

## Instalação

Pré-requisitos: Node.js 20+ e npm.

```bash
git clone https://github.com/bmorari/aarin-tech-qa-challenge.git
cd aarin-tech-qa-challenge
npm ci
npx playwright install chromium
```

Para Linux ou GitHub Actions:

```bash
npx playwright install --with-deps chromium
```

## Como executar

Executar em modo headless:

```bash
npm test
```

Executar com o navegador visível:

```bash
npm run test:headed
```

Executar em modo de depuração:

```bash
npm run test:debug
```

Executar no modo UI:

```bash
npm run test:ui
```

Verificar o TypeScript:

```bash
npm run typecheck
```

Executar o ESLint:

```bash
npx eslint .
```

Formatar o código:

```bash
npm run format
```

Abrir o relatório HTML:

```bash
npm run report
```

O relatório deve ser aberto depois da execução dos testes:

```bash
npm test
npm run report
```

Para executar usando outra URL:

```bash
BASE_URL=https://lojaebac.ebaconline.art.br npm test
```

## Estrutura do projeto

```text
.
├── tests/e2e/purchase-flow.spec.ts
├── tests/pages/
├── .github/workflows/playwright.yml
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

Os Page Objects concentram os locators e as ações de cada página. O teste E2E descreve a jornada de negócio.

## Cenário automatizado

O teste principal cobre:

1. Acesso à página inicial.
2. Seleção do produto Augusta Pullover Jacket.
3. Seleção de tamanho e cor.
4. Inclusão do produto no carrinho.
5. Acesso ao carrinho.
6. Alteração da quantidade.
7. Atualização e validação do subtotal.
8. Acesso ao checkout.
9. Preenchimento dos dados obrigatórios.
10. Aceite dos termos.
11. Tentativa de finalização do pedido.

## Análise de qualidade

### Cenários críticos

- Inclusão do produto no carrinho: `[PREENCHER]`
- Alteração da quantidade: `[PREENCHER]`
- Atualização do subtotal: `[PREENCHER]`
- Finalização do checkout: `[PREENCHER]`

### Riscos identificados

- Instabilidade do ambiente público, incluindo respostas `502 Bad Gateway`.
- Catálogo ou carrinho com estado variável entre execuções.
- Atualizações assíncronas no carrinho e checkout.
- Dependência de integrações externas de pagamento.
- Ausência de dados para realizar um pagamento real.

### O que não foi testado

- Pagamento real com cartão.
- Integrações externas de pagamento.
- Testes de carga, segurança e performance.
- Compatibilidade completa com todos os navegadores.
- Tela “Meus Pedidos”, caso não existam credenciais ou pedido de teste disponível.

**Justificativa:** `[PREENCHER com as limitações do ambiente e do escopo do desafio.]`

## Investigação: pagamento aprovado, pedido ausente

A primeira ação seria correlacionar uma transação real com o pedido usando o ID da transação, usuário, horário e meio de pagamento. Primeiro eu confirmaria se o provedor aprovou o pagamento. Depois verificaria nos logs se o webhook foi recebido, processado e se o pedido foi criado para o usuário correto.

Minha hipótese inicial seria uma falha assíncrona entre a confirmação do pagamento, a persistência do pedido e a API de “Meus Pedidos”. Também investigaria eventos duplicados, retries e problemas de consistência eventual.

Para reduzir a incerteza, eu compararia três casos:

1. Pagamento aprovado com pedido visível.
2. Pagamento aprovado sem pedido visível.
3. Pagamento pendente.

Essa comparação ajuda a identificar se a falha está no pagamento, no processamento do backend, na API ou na interface.

## Evidências

- Relatório HTML: `[ADICIONAR LINK OU CAMINHO]`
- Screenshot: `[ADICIONAR LINK OU CAMINHO]`
- Vídeo: `[ADICIONAR LINK OU CAMINHO]`
- Trace: `[ADICIONAR LINK OU CAMINHO]`

Em caso de falha, o Playwright gera evidências em:

```text
playwright-report/
test-results/
```

Para abrir um trace:

```bash
npx playwright show-trace caminho/para/trace.zip
```

## CI

O workflow do GitHub Actions está em:

```text
.github/workflows/playwright.yml
```

Ele instala as dependências, instala o Chromium, executa typecheck, lint e testes, e publica o relatório como artefato.

## Status da execução

- Data: `[PREENCHER]`
- Resultado: `[PREENCHER]`
- Navegador: Chromium
- Limitações observadas: `[PREENCHER]`
