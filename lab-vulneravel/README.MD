# Argus — Laboratório de Correção de Vulnerabilidades

## 1. Sobre o projeto

Este projeto consiste em um laboratório de segurança desenvolvido para identificar, explorar em ambiente controlado e corrigir vulnerabilidades comuns em aplicações web.

O objetivo é demonstrar como falhas de implementação podem comprometer a autenticação, a autorização, a confidencialidade dos dados e a segurança das aplicações.

Foram identificadas e corrigidas sete vulnerabilidades, com testes automatizados utilizando Vitest para validar as correções e garantir que as funcionalidades legítimas continuem operacionais.

## 2. Vulnerabilidades corrigidas

### 2.1. SQL Injection na autenticação

**Problema:**

O sistema permitia que entradas maliciosas fossem utilizadas para manipular consultas SQL durante o processo de autenticação.

Um atacante poderia tentar alterar a lógica da consulta para acessar a aplicação sem fornecer credenciais válidas.

**Correção implementada:**

- Substituição de consultas SQL construídas por concatenação por consultas parametrizadas.
- Utilização de parâmetros preparados para consultar o usuário pelo nome.
- Validação dos dados recebidos no login.
- Verificação da senha por meio de comparação segura com o hash armazenado.

**Resultado esperado:**

Entradas maliciosas não conseguem alterar a estrutura da consulta SQL nem autenticar usuários indevidamente.

### 2.2. IDOR — Insecure Direct Object Reference

**Problema:**

A aplicação permitia que um usuário autenticado tentasse acessar documentos pertencentes a outros usuários por meio da alteração do identificador na URL.

Isso poderia expor informações privadas sem autorização.

**Correção implementada:**

- Verificação da autenticação antes de consultar o documento.
- Validação do identificador recebido pela rota.
- Consulta do documento pelo identificador informado.
- Verificação de propriedade comparando `owner_id` do documento com `userId` da sessão autenticada.
- Retorno HTTP `403 Forbidden` quando o documento pertence a outro usuário.

**Resultado esperado:**

Um usuário somente consegue visualizar documentos pertencentes à própria conta.

### 2.3. Ausência de limite de tentativas de autenticação

**Problema:**

O sistema permitia tentativas ilimitadas de login, facilitando ataques de força bruta e tentativas automatizadas de descoberta de senhas.

**Correção implementada:**

- Implementação de controle de tentativas por endereço IP.
- Limite de cinco tentativas malsucedidas.
- Janela de bloqueio de 15 minutos.
- Retorno HTTP `429 Too Many Requests` quando o limite é atingido.
- Utilização do cabeçalho `Retry-After` para informar o tempo restante do bloqueio.

**Resultado esperado:**

Tentativas excessivas de autenticação são temporariamente bloqueadas.

### 2.4. Sessões sem expiração adequada

**Problema:**

Tokens de autenticação sem validação adequada de validade poderiam continuar sendo aceitos indevidamente.

Isso aumenta o risco de utilização de sessões antigas ou comprometidas.

**Correção implementada:**

- Implementação de expiração dos tokens de autenticação.
- Validação da validade da sessão durante a autenticação das requisições.
- Rejeição de tokens expirados.
- Utilização de testes com avanço controlado do tempo para verificar a expiração.

**Resultado esperado:**

Tokens expirados deixam de autorizar requisições. O teste valida que uma sessão não continua válida após 16 minutos.

### 2.5. Exposição de segredo no código-fonte

**Problema:**

Uma chave administrativa estava definida diretamente no código-fonte.

Credenciais armazenadas dessa maneira podem ser encontradas por qualquer pessoa com acesso ao repositório.

**Correção implementada:**

- Remoção da dependência de uma chave administrativa fixa no código.
- Utilização da variável de ambiente `ADMIN_API_KEY`.
- Comparação da chave recebida no cabeçalho `x-api-key` com o valor configurado no ambiente.
- Rejeição de acessos quando a chave não está configurada ou é inválida.

**Resultado esperado:**

A chave antiga exposta no código não permite mais acessar o painel administrativo.

A chave administrativa deve ser configurada por variável de ambiente, nunca diretamente no código-fonte.

### 2.6. Armazenamento de senhas em texto puro

**Problema:**

As senhas dos usuários eram armazenadas diretamente no banco de dados, permitindo que qualquer pessoa com acesso aos registros pudesse visualizar as credenciais originais.

**Correção implementada:**

- Implementação de hash de senhas utilizando `bcryptjs`.
- Utilização de fator de custo 10 no processo de hash.
- Comparação das credenciais por meio de `bcrypt.compare`.
- Remoção da exposição de senhas nas respostas da API administrativa.

**Resultado esperado:**

As senhas não são armazenadas em texto puro e não são retornadas pela API administrativa.

### 2.7. XSS refletido — Cross-Site Scripting

**Problema:**

O parâmetro de busca recebido pela aplicação era inserido diretamente no HTML da resposta.

Um atacante poderia enviar código HTML ou JavaScript malicioso, que seria refletido sem tratamento adequado.

**Correção implementada:**

- Implementação de uma função de escape de HTML.
- Tratamento dos caracteres especiais `&`, `<`, `>`, `"` e `'`.
- Aplicação do escape antes de inserir o termo pesquisado no HTML.

**Resultado esperado:**

Conteúdos enviados pelo usuário são apresentados como texto, impedindo que tags HTML ou scripts sejam interpretados como código executável.

## 3. Tecnologias utilizadas

- **Next.js** — Estrutura da aplicação e implementação das rotas de API.
- **TypeScript** — Tipagem e desenvolvimento da aplicação.
- **SQLite / sql.js** — Banco de dados utilizado no laboratório.
- **bcryptjs** — Hash e comparação de senhas.
- **Vitest** — Execução dos testes automatizados.

## 4. Testes de segurança

O projeto possui testes automatizados para verificar as correções implementadas.

Os testes validam tanto os cenários de ataque quanto a preservação das funcionalidades legítimas.

| Vulnerabilidade      | Validação                                       |
| -------------------- | ----------------------------------------------- |
| SQL Injection        | Entradas maliciosas não autenticam usuários     |
| IDOR                 | Alice não acessa documentos de Bob              |
| Força bruta          | Bloqueio após cinco tentativas inválidas        |
| Sessão sem expiração | Token rejeitado após 16 minutos                 |
| Segredo exposto      | Chave antiga não autoriza acesso administrativo |
| Senhas em texto puro | Banco armazena hashes e API não retorna senhas  |
| XSS refletido        | Conteúdo HTML malicioso é escapado              |

### Executar os testes

Instale as dependências:

```bash
npm install
```

Execute todos os testes:

```bash
npx vitest run tests/security.test.ts
```

Execute os testes de uma vulnerabilidade específica:

```bash
npx vitest run tests/security.test.ts -t "SQL injection"
```

Para executar os testes de XSS:

```bash
npx vitest run tests/security.test.ts -t "XSS refletido"
```

## 5. Variáveis de ambiente

A chave administrativa deve ser configurada externamente:

```env
ADMIN_API_KEY=sua-chave-administrativa-segura
```

Não publique valores reais de credenciais ou segredos no repositório.

## 6. Considerações de segurança

As correções implementadas reduzem riscos associados às sete vulnerabilidades analisadas. Entretanto, a implementação não representa uma certificação de segurança nem garante a ausência de outras vulnerabilidades.

Em um ambiente de produção, também devem ser considerados:

- Armazenamento persistente e compartilhado do controle de tentativas de login.
- Proteção adequada contra falsificação de cabeçalhos de IP e configuração confiável de proxy.
- Gerenciamento e rotação de segredos.
- HTTPS obrigatório.
- Política de autorização consistente em todas as rotas.
- Monitoramento e registro de eventos de segurança.
- Proteção contra CSRF quando aplicável.
- Validação de entrada e saída em todos os pontos de integração.

## 7. Conclusão

O laboratório demonstra a identificação e a correção de sete vulnerabilidades relevantes para a segurança de aplicações web.

As alterações foram acompanhadas por testes automatizados, permitindo verificar o comportamento esperado após as correções e reduzir o risco de regressões.

O projeto tem finalidade educacional e utiliza dados fictícios em ambiente controlado.

---

**Projeto:** Argus — Laboratório de Correção de Vulnerabilidades  
**Desenvolvimento:** Anderson Gama Silva, Gabriel Henrique Sponchiado
**Objetivo:** Estudo prático de segurança de aplicações web.
