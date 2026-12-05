# Argus

**Antes de clicar, assinar ou transferir, confira se é oficial.**

O Argus é um verificador para o investidor: ele cola um **link** ou um **endereço de carteira** e recebe, em segundos, se aquele item consta no **registro assinado** de canais oficiais da empresa.

Este repositório responde ao desafio 10, *"Não caia no golpe nem deixe invadir"*, e reúne três partes:

1. **Verificador Argus** (backend Java + front Next.js): confere links e carteiras contra um registro assinado.
2. **Guia de resposta de 30 minutos**: o que a empresa faz quando um golpe é reportado.
3. **Laboratório vulnerável** (Next.js + TypeScript): sistema fictício com falhas plantadas, com correções e testes que provam que cada falha foi fechada.

> **O que o Argus afirma e o que não afirma.**
> "Reconhecido" significa apenas que o item **consta no registro assinado**. Não prova que uma mensagem, um investimento ou uma transação seja seguro.
> "Não reconhecido" **não** significa "golpe comprovado": significa que o item não está no registro, e a pessoa deve confirmar pelo canal oficial.
> O Argus nunca emite "selo de segurança".

---

## 1. Verificar um link ou carteira

### Como funciona

```
Investidor → Front (Next.js) → POST /checker → Backend (Spring Boot)
                                                  │
                                    registro assinado (PostgreSQL)
                                                  │
                  1. confere a assinatura (Ed25519)
                  2. confere a validade
                  3. confere a versão (rejeita lista mais antiga que a já vista)
                  4. procura em "revoked" e depois em "channels" (igualdade exata)
```

A ordem importa: se a assinatura falhar, o Argus nem olha a lista.

### Os resultados possíveis

| Status | Quando acontece | O que o investidor vê |
|---|---|---|
| `RECOGNIZED` | Está no registro assinado, válido e não revogado | "Reconhecido no registro" (com versão e validade) |
| `NOT_RECOGNIZED` | Não está no registro, ou está revogado, ou a entrada não pôde ser lida | "Não reconhecido neste registro; confirme pelo canal oficial" |
| `NOT_CONFIRMED` | Assinatura inválida, registro vencido ou versão mais antiga que a já vista | "Não consegui confirmar agora. Não tome nenhuma ação e use o canal oficial" |
| `INVALID_INPUT` (HTTP 400) | Entrada vazia ou maior que 2048 caracteres | Pedido para informar um link ou carteira válidos |
| `RATE_LIMITED` (HTTP 429) | Consultas demais em pouco tempo | Pedido para aguardar e tentar de novo |

### O registro assinado

Um arquivo JSON com a lista de canais oficiais, publicado junto com a assinatura Ed25519 de quem tem a chave privada.

```json
{
  "version": 2,
  "issued_at": "2026-11-28T00:00:00Z",
  "expires_at": "2026-12-28T10:00:00Z",
  "channels": [
    { "type": "domain", "value": "glina.example" },
    { "type": "wallet", "value": "0x1111111111111111111111111111111111111111" }
  ],
  "revoked": [
    { "type": "domain", "value": "promo.glina.example" }
  ]
}
```

- Quem alterar **uma letra** do JSON invalida a assinatura. Mesmo com acesso ao banco, o invasor não consegue forjar uma lista.
- A comparação de domínio é **exata**: `glina.example.golpe.example` e `glina-invest.example` não passam.
- A **versão** só pode subir. Uma lista antiga, ainda assinada, é recusada.
- A validade é curta de propósito, para que uma lista abandonada deixe de valer sozinha.
- Revogar um canal é publicar uma **nova versão assinada** com o item em `revoked`.

### Defesas do serviço

- Limite de requisições no `/checker` (10 consultas por minuto por IP; resposta 429).
- Validação do tamanho e do conteúdo da entrada.
- CORS restrito à origem do front (`http://localhost:3000`).
- Spring Security: apenas `/checker` é público; o restante exige autenticação.
- Actuator limitado ao `health`.
- Log de consultas com **status e hora**, sem o texto digitado; o IP vira um hash com sal, e 429 e entradas inválidas são marcados como suspeitos.
- Chave privada, sal do log e demais segredos fora do código e fora do Git.

### Rodar o backend

Requisitos: Java 21, Maven e PostgreSQL.

```bash
# 1. Gerar chaves (descartáveis, só para demonstração) e assinar o registro
#    Rode a classe Generator (pacote utils) pela IDE ou com --assinar, conforme o seu setup.
#    Cria: chaves/publica.b64, chaves/privada.b64 e register/register.sig

# 2. Subir o backend (porta 8080)
LOG_SALT=troque-este-valor ./mvnw spring-boot:run
```

Se você regenerar as chaves, apague o registro antigo do banco (`DELETE FROM signed_register;`), porque a assinatura antiga não confere mais, e **reinicie o app**.

Para publicar uma nova lista: edite o JSON, **aumente a `version`**, rode o `Generator` e reinicie o app.

> `chaves/privada.b64` e `state/` nunca entram no Git (ver `.gitignore`).

### Rodar o front

```bash
cd frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:8080" > .env.local
npm install
npm run dev        # http://localhost:3000
```

Reinicie o `npm run dev` sempre que alterar o `.env.local`.

### Testar o sistema principal pelo link

Link do Argus: **`https://COLE-AQUI-O-LINK-DO-ARGUS`**

Cole cada entrada abaixo no campo de verificação:

| Entrada | Resultado esperado |
|---|---|
| `https://glina.example` | Reconhecido |
| `app.glina.example` | Reconhecido |
| `0x1111111111111111111111111111111111111111` | Reconhecido |
| `https://glina-invest.example/urgente` | Não reconhecido (domínio parecido) |
| `https://glina.example.golpe.example` | Não reconhecido (domínio parecido) |
| `https://promo.glina.example` | Não reconhecido (revogado) |
| `0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` | Não reconhecido (carteira fora do registro) |

Testes pelo terminal (troque o endereço se o backend não for local):

```bash
curl -i -X POST http://localhost:8080/checker \
  -H "Content-Type: text/plain" \
  -d "https://glina.example"

# limite de requisições: depois da 10ª chamada no minuto, deve aparecer 429
for i in $(seq 1 12); do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:8080/checker \
    -H "Content-Type: text/plain" -d "https://glina.example"
done
```

Teste da assinatura (só em ambiente local): com o app rodando, altere uma letra do JSON na tabela `signed_register` e consulte qualquer link. O resultado deve ser `NOT_CONFIRMED`, com a mensagem de que a assinatura não confere. Restaure o registro depois.

Use apenas domínios `.example`, carteiras de teste e dados sintéticos. Não envie mensagens reais durante simulações.

---

## 2. Guia de 30 minutos: o que a empresa faz quando um golpe é reportado

Use depois que o investidor verificar o link e o resultado não bastar, ou quando alguém avisar que caiu ou quase caiu. Dois papéis: **Líder do incidente** e **Comunicação e evidências**.

| Tempo | Ação | Responsável |
|---|---|---|
| 0–5 min | Receber o relato. Registrar quem avisou, quando e por qual canal. Abrir o registro do incidente | Líder |
| 5–10 min | Preservar evidências: prints, URL completa, número ou perfil de origem, horário. **Não clicar no link** | Evidências |
| 10–15 min | Classificar: perfil falso, link falso, PDF ou áudio falso, pedido de assinatura de carteira ou possível vazamento | Líder |
| 15–20 min | Se um canal **oficial** foi comprometido, revogá-lo: publicar nova versão assinada do registro com o item em `revoked` | Líder |
| 20–25 min | Avisar os investidores pelo canal oficial, em linguagem clara e sem alarmismo | Comunicação |
| 25–30 min | Pedir a derrubada do perfil ou do site falso à plataforma. Orientar quem já interagiu. Registrar o que ainda é incerto | Os dois |

### Mensagem-modelo de alerta

> Identificamos mensagens falsas usando o nome da nossa empresa. Antes de clicar, responder ou assinar qualquer coisa, confira o link ou a carteira no verificador Argus. Nunca pedimos senha, frase secreta da carteira ou aprovação de gastos por mensagem privada. Se você interagiu com algo suspeito, siga o passo a passo abaixo e fale com a gente pelo canal oficial.

### Para quem já clicou ou assinou

1. Não clique mais e não responda ao contato.
2. Troque as senhas das contas afetadas e ative a verificação em duas etapas.
3. Se assinou uma permissão na carteira, **revogue as permissões** de gasto e, se possível, mova os ativos para uma carteira nova.
4. Nunca informe a frase secreta da carteira a ninguém.
5. Avise a empresa pelo canal oficial e guarde prints e links, sem abri-los de novo.

### Depois do incidente

- Registrar linha do tempo, o que funcionou e o que faltou.
- Conferir se o registro assinado foi atualizado e se a versão subiu.
- Rever os alertas e o log de tentativas suspeitas do período.

---

## 3. Laboratório vulnerável

Sistema **fictício e propositalmente vulnerável**, criado pelo time, em Next.js + TypeScript, para demonstrar o problema e a correção de cada falha. Ele **não faz parte** do Argus em produção.

> **Use somente em `localhost`, com os dados de teste que já vêm no código. Nunca publique este sistema em servidor.**
> Só a cópia do próprio time pode ser testada. Não ataque sistemas da Glina nem de terceiros.

### Duas versões no Git

| Tag | Estado | `npm test` |
|---|---|---|
| `v1-vulneravel` | 7 falhas plantadas | 9 falham, 5 passam |
| `v2-corrigido` (branch `main`) | falhas corrigidas | 14 passam |

### Rodar

```bash
cd lab-vulneravel
npm install
npm run dev        # http://127.0.0.1:3001 (a porta 3000 é do front do Argus)
npm test           # testes de regressão
```

O banco é SQLite em memória: reiniciar o app restaura os dados. Usuários de teste: `admin`, `alice` e `bob`. Documentos 1, 2 e 3, um para cada.

### Como testar antes e depois

```bash
git checkout v1-vulneravel && npm test   # evidência "antes": 9 testes falham
git checkout main && npm test            # evidência "depois": 14 testes passam
git diff v1-vulneravel main              # o que mudou
git rev-parse HEAD                       # registre o commit examinado no relatório
```

Para treinar de verdade, fique na `v1-vulneravel`, corrija por conta própria até os testes passarem e só então compare com o `main`.

### As falhas

| # | Gravidade | Falha | Como reproduzir (na cópia local) | Correção |
|---|---|---|---|---|
| 1 | Crítica | SQL injection no login | Entrar com usuário `admin'--` e qualquer senha | Consulta parametrizada |
| 2 | Alta | Acesso ao documento de outro usuário (IDOR) | Logado como `alice`, abrir `/api/documents/3` | Conferir dono ou perfil admin |
| 3 | Alta | Sem limite de tentativas de login | Errar a senha várias vezes seguidas | 5 erros por usuário por minuto, depois 429 |
| 4 | Média | Sessão nunca expira | Reusar um token depois de muito tempo | Expiração em 15 minutos |
| 5 | Alta | Chave administrativa escrita no código | Chamar `/api/admin/users` com a chave que está no código | Chave só por variável de ambiente `ADMIN_API_KEY` |
| 6 | Alta | Senhas em texto puro, devolvidas pelo painel | Chamar `/api/admin/users` | Hash scrypt com sal; painel não devolve senhas |
| 7 | Média | XSS refletido na busca | Buscar `<script>alert(1)</script>` | Escapar o HTML, CSP e `nosniff` |

### Ficha por falha (modelo do relatório)

```
Falha / gravidade:
Commit examinado:
Reprodução (passos na cópia local):
Impacto (o que o invasor consegue):
Causa:
Correção:
Teste de regressão: antes (falha) → depois (passa)
```

### Teste de sobrecarga na própria cópia

```bash
npx autocannon -c 50 -d 20 "http://127.0.0.1:3001/api/search?q=a"
```

Registre se o serviço continuou respondendo e quantas requisições falharam. O limite de requisições é uma camada de defesa, não uma garantia contra qualquer ataque de indisponibilidade.

---

## Limites e honestidade

- O Argus prova **correspondência com o registro assinado**, não segurança. Um canal oficial comprometido continua constando no registro até ser revogado.
- A versão mais alta já vista é guardada em arquivo (`state/highest-version.txt`); quem apagar esse arquivo reabre a possibilidade de aceitar uma lista antiga ainda válida.
- O limite de requisições do `/checker` e o do laboratório são em memória: reiniciar o app zera os contadores.
- No laboratório, as falhas foram **plantadas pelo time**: a demonstração mostra o problema e a correção, não uma descoberta em sistema de terceiros.
- O alerta de incidente é uma linha de log (`SECURITY_ALERT`); não há integração com e-mail ou painel.
- Nenhuma conformidade com o ASVS é declarada. As correções são inspiradas em controles dele.
- Chaves, contas, carteiras, domínios e dados deste repositório são sintéticos e descartáveis.

## Referências

- CERT.br, Cartilha e fascículos: https://cartilha.cert.br/fasciculos/
- OWASP ASVS: https://asvs.owasp.org/
- OWASP Logging Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- OWASP Juice Shop (alternativa de laboratório): https://owasp.org/projects/juice-shop
