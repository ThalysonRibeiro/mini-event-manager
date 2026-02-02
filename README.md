# 🎯 Desafio de Sobriedade: Mini Event Manager

**Regra de Ouro:** ZERO IA. Use apenas documentação oficial (Next.js, Prisma, MDN).
**Tempo estimado:** 1h30 - 3h.

---

## 🚀 O Desafio

Você vai construir um **Sistema de Venda de Ingressos** simplificado.
O objetivo não é o layout bonito, é a **lógica funcionando**.

### 1. Stack

- **Next.js** (App Router)
- **Prisma** (SQLite para não perder tempo com Docker)
- **Tailwind** (Opcional, pode ser CSS puro)
- **Server Actions** (Recomendado) ou API Routes

### 2. O Banco de Dados (Schema)

Você precisa criar algo parecido com isso (pode adaptar):

- **Event**
  - `id`: String (UUID)
  - `name`: String
  - `price`: Float
  - `totalTickets`: Int (Total disponível)
- **Ticket**
  - `id`: String
  - `eventId`: Relação com Event
  - `customerEmail`: String (simulado)

---

## 3. Requisitos Funcionais (O que tem que funcionar)

### A. Dashboard de Eventos

1. Uma página listando todos os eventos.
2. Cada card deve mostrar:
   - Nome do evento
   - Preço
   - **Ingressos Restantes** (Cálculo: `Total - Vendidos`). ⚠️ **Aqui está o teste de lógica.**

### B. Criação de Evento

1. Um formulário simples para criar um evento novo.
2. Campos: Nome, Preço, Quantidade de Ingressos.

### C. A Compra (O Teste Pleno)

1. No card do evento, um botão "Comprar Ingresso".
2. Ao clicar:
   - Pedir um email (pode ser um `prompt` do navegador ou input simples).
   - Chamar uma Server Action.
   - **VALIDAÇÃO CRÍTICA**: Verificar no backend se ainda tem ingresso. Se a UI diz que tem, mas o banco diz que acabou, deve dar erro!
   - **Simulação de Pagamento**: Adicione um `await new Promise(r => setTimeout(r, 2000))` para simular o Stripe.
   - Criar o registro na tabela `Ticket`.
   - Revalidar a página (`revalidatePath`) para atualizar o contador de ingressos.

---

## 4. Onde você vai travar (e como destravar sem IA)

1. **Contagem de Ingressos**: Você vai precisar agrupar dados (`_count` no Prisma ou contar no JS). Olhe a doc do Prisma sobre `Relation queries`.
2. **Reatividade**: Atualizar o número de ingressos na tela sem dar F5. (Dica: Server Actions + `revalidatePath`).
3. **Botão Loading**: Durante os 2 segundos de "fake delay", o botão tem que mostrar "Processando..." (Dica: `useFormStatus` ou state local).

> **Note** Utilizei `$queryRaw` com SQL puro nas consultas ao invés das queries do Prisma, pra testar meu conhecimento de SQL na prática.
> A decisão de calcular os ingressos restantes diretamente na query (`LEFT JOIN` + `GROUP BY`) foi pra evitar buscar todos os tickets e contar em memória, o que não escalaria bem.
