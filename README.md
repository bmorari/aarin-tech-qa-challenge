# EBAC Shop — Desafio Técnico de QA

Automação E2E da jornada de compra da EBAC Shop, desenvolvida com Playwright e TypeScript.

**Repositório:** https://github.com/bmorari/aarin-tech-qa-challenge  
**Aplicação:** http://lojaebac.ebaconline.art.br/

## 1. Informações do projeto

### Objetivo

O projeto tem como objetivo validar, de ponta a ponta, as principais etapas da jornada de compra da EBAC Shop: seleção de um produto, inclusão no carrinho, alteração da quantidade e avanço até o checkout.

A automação foi construída com foco em legibilidade, organização e facilidade de manutenção. Para isso, os elementos e ações de cada página ficam concentrados em Page Objects, enquanto o teste E2E descreve o fluxo de negócio.

### Tecnologias utilizadas

- **Playwright:** automação de testes de interface.
- **TypeScript:** tipagem e organização do código.
- **Node.js e npm:** execução e gerenciamento de dependências.
- **Chromium:** navegador utilizado na execução.
- **GitHub Actions:** execução automatizada do fluxo de validação em CI.

### Estrutura do projeto

```text
.
├── tests/
│   ├── data/
│   │   └── purchase.data.ts
│   ├── e2e/
│   │   └── purchase-flow.spec.ts
│   └── pages/
├── evidence/
│   ├── execution-local.png
│   ├── execution-video.mov
│   └── playwright-report.png
├── .github/
│   └── workflows/
│       └── playwright.yml
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

### Cenário automatizado

O teste principal cobre as seguintes etapas:

1. Acesso à página inicial.
2. Seleção do produto **Augusta Pullover Jacket**.
3. Seleção de tamanho e cor.
4. Inclusão do produto no carrinho.
5. Acesso à página do carrinho.
6. Alteração da quantidade do item.
7. Validação da atualização do subtotal.
8. Avanço para o checkout.
9. Preenchimento dos dados obrigatórios.
10. Aceite dos termos.
11. Tentativa de finalização do pedido e validação do resultado apresentado pelo ambiente.

O fluxo foi mantido em um cenário E2E para validar a continuidade das informações entre as etapas da compra.

## 2. Instalação

### Pré-requisitos

- Node.js 20 ou superior.
- npm.

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/bmorari/aarin-tech-qa-challenge.git
cd aarin-tech-qa-challenge
npm ci
npx playwright install chromium
```

Em ambientes Linux ou no GitHub Actions, instale também as dependências do navegador:

```bash
npx playwright install --with-deps chromium
```

## 3. Como executar

### Executar os testes

Modo headless (sem abrir a janela do navegador):

```bash
npm test
```

Com o navegador visível:

```bash
npm run test:headed
```

Em modo de depuração:

```bash
npm run test:debug
```

Com a interface do Playwright:

```bash
npm run test:ui
```

### Verificações adicionais

Verificar os tipos do TypeScript:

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

### Relatório de execução

Depois de executar os testes, abra o relatório HTML:

```bash
npm test
npm run report
```

## 4. Análise de qualidade

### Cenários considerados mais críticos

Durante o mapeamento, eu priorizaria os cenários que representam as etapas centrais da jornada de compra e que podem comprometer a experiência do usuário caso apresentem falhas.

1. **Seleção e inclusão do produto no carrinho:** validar se o produto escolhido, incluindo suas variações de tamanho e cor, é o mesmo que aparece no carrinho.
2. **Alteração da quantidade:** verificar se a quantidade pode ser modificada e se o carrinho reflete o novo valor.
3. **Consistência dos valores:** conferir se o subtotal é atualizado de acordo com a quantidade escolhida.
4. **Continuidade dos dados no checkout:** garantir que o produto e as informações do carrinho sejam mantidos ao avançar para a próxima etapa.
5. **Finalização do pedido:** verificar até onde o ambiente permite concluir o fluxo e se a resposta apresentada é coerente com a ação realizada.

A prioridade foi dada ao impacto funcional e à consistência das informações ao longo da jornada, especialmente nos pontos que envolvem produto, quantidade e valores.

### Riscos identificados

- Instabilidade do ambiente público, incluindo respostas `502 Bad Gateway`.
- Catálogo ou carrinho com estado variável entre execuções, especialmente devido à indisponibilidade de estoque.
- Problemas de renderização e estrutura HTML legada, que podem afetar a identificação dos elementos.
- Lentidão no carregamento das páginas, impactando a execução dos testes.
- Atualizações assíncronas no carrinho e checkout.

### Problemas encontrados durante a execução

- **Indisponibilidade de estoque:** depois de várias execuções, o produto escolhido ficou sem estoque, impedindo a repetição do fluxo com os mesmos dados.
- **Renderização inconsistente:** em alguns momentos, a página apresentou comportamentos de renderização pouco previsíveis. A aplicação aparenta utilizar uma estrutura mais antiga, enquanto o Playwright e o navegador utilizados são atuais.
- **Respostas `502 Bad Gateway`:** ocorreram falhas temporárias de comunicação com o ambiente, interrompendo algumas execuções.
- **Lentidão no carregamento:** o tempo de resposta das páginas variou e, em determinados momentos, prejudicou a execução dos testes.
- **HTML legado ou pouco convencional:** a estrutura do HTML nem sempre era simples ou previsível, tornando a identificação de elementos e a manutenção dos seletores mais trabalhosas.

### O que não foi testado

- Fluxos menos convecionais da aplicação (cadastro, blogs, categorias, diferentes homes, etc).
- Outras formas de "pagamento".
- Testes de carga e performance.
- Testes de compatibilidade entre navegadores (Firefox e WebKit).
- Compatibilidade com dispositivos móveis e diferentes resoluções.
- Variedade de produtos.

**Justificativa:** Nesta primeira entrega, priorizei a automação da jornada principal de compra, conforme solicitado no desafio. O objetivo foi validar o fluxo de ponta a ponta, desde a seleção do produto até a etapa de finalização do pedido. Os demais cenários poderão ser adicionados gradualmente em futuras evoluções da suíte, ampliando a cobertura funcional sem comprometer a organização e a manutenção dos testes.

## 5. Investigação: pagamento aprovado, mas o pedido não aparece em "Meus Pedidos"

Minha primeira ação seria selecionar uma transação afetada e realizar uma correlação de ponta a ponta usando todos os identificadores disponíveis, como `order_id`, `payment_id`, usuário, e-mail, data e horário aproximado da compra e, se existir, `correlation_id` ou `transaction_id`.

A hipótese inicial seria que o pagamento foi aprovado, mas o evento responsável pela criação ou atualização do pedido não foi processado corretamente. Isso pode acontecer por falha no webhook do provedor de pagamento, erro na publicação ou no consumo de uma mensagem, pedido enviado para uma fila de erro, problema de persistência ou associação incorreta entre o pedido e o usuário.

Para reduzir a incerteza rapidamente, eu compararia uma transação afetada com uma transação bem-sucedida e verificaria, nessa ordem:

1. Se o pagamento foi realmente capturado ou liquidado, e não apenas autorizado ou marcado como aprovado pelo frontend.
2. Se o webhook ou evento de confirmação foi recebido pelo backend.
3. Se o evento foi publicado, consumido ou direcionado para uma fila de erro.
4. Se houve erro durante a criação do pedido ou sua associação ao usuário.
5. Se o pedido foi persistido corretamente no banco de dados.
6. Se o endpoint de “Meus Pedidos” retorna o pedido e se o problema está apenas na interface, no cache ou na leitura de uma réplica atrasada.

Com essa investigação, eu conseguiria identificar em qual etapa o fluxo deixou de avançar: confirmação do pagamento, comunicação entre serviços, processamento assíncrono, persistência ou consulta dos pedidos.

O resultado esperado seria um defeito registrado com os identificadores da transação, horários, evidências dos logs, etapa provável da falha, comportamento atual e comportamento esperado. Assim, o time de Produto e o time de Backend receberiam informações suficientes para reproduzir o problema e direcionar a correção.

## 6. Próximas evoluções

Com mais tempo e acesso estável ao ambiente, eu ampliaria a cobertura gradualmente, priorizando cenários que aumentem a variedade de comportamentos validados sem deixar a suíte difícil de manter.

- **Outros métodos de pagamento:** adicionar cenários com as opções disponíveis no ambiente, mesmo que sejam métodos fictícios ou simulados.
- **Carrinho com múltiplos produtos:** validar inclusão, remoção, alteração de quantidade e cálculo dos valores com diferentes itens.
- **Aplicação de cupons:** cobrir cupons válidos, inválidos, expirados e regras de aplicação.
- **Vitrine e catálogo:** validar a listagem de produtos, filtros e diferentes opções de ordenação disponíveis.
- **Lista de desejos:** adicionar e remover produtos e conferir se a seleção é mantida conforme o comportamento esperado.
- **Cenários negativos do checkout:** verificar mensagens e bloqueios quando campos obrigatórios não forem preenchidos ou receberem dados inválidos.
- **Dados de teste dinâmicos:** substituir os dados fixos de preenchimento por uma função que gere informações aleatórias e válidas para cada execução, evitando colisões e facilitando a repetição dos cenários.

A ideia é evoluir a cobertura a partir do fluxo principal já automatizado, mantendo os testes independentes sempre que possível e reaproveitando os Page Objects e funções auxiliares.

## 7. Evidências

As evidências da execução estão disponíveis na pasta `evidence/`:

- **Screenshot da execução local:** `evidence/execution-local.png`
- **Vídeo da execução local:** `evidence/execution-video.mov`
- **Print do relatório Playwright:** `evidence/playwright-report.png`

Em caso de falha, os arquivos gerados pelo Playwright ficam nos diretórios configurados para o relatório e os resultados dos testes, normalmente:

```text
playwright-report/
test-results/
```

Para abrir um trace:

```bash
npx playwright show-trace caminho/para/trace.zip
```

## 8. Integração contínua (CI)

O workflow do GitHub Actions está localizado em:

```text
.github/workflows/playwright.yml
```

O workflow instala as dependências, instala o Chromium, executa as verificações de TypeScript e ESLint, roda os testes e publica o relatório como artefato, conforme a configuração do pipeline.
