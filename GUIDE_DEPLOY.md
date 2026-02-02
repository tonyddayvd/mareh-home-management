# Plano de Publicação e Manutenção - Mareh

## 1. Publicação Grátis (Vercel + Supabase)

### A. Frontend (O que o cliente vê) - Vercel
A Vercel é a criadora do Next.js e tem o melhor plano grátis.
1.  Crie uma conta em [vercel.com](https://vercel.com).
2.  Instale a CLI da Vercel no terminal do VS Code:
    ```powershell
    npm install -g vercel
    ```
3.  Para publicar, apenas digite no terminal (dentro da pasta do projeto):
    ```powershell
    vercel
    ```
    *   Responda `Y` (Yes) para tudo.
    *   Em 1 minuto, ele te dará um link (ex: `mareh-app.vercel.app`) que já funciona mundialmente!

### B. Backend (Banco de Dados) - Supabase
1.  Crie uma conta em [supabase.com](https://supabase.com).
2.  Crie um "New Project" (coloque uma senha forte).
3.  Vá em **SQL Editor** (menu lateral) -> "New Query".
4.  Copie e cole o conteúdo do arquivo `database/schema.sql` que criei para você.
5.  Clique em **Run**. Pronto, seu banco está criado!

---

## 2. Guia de Manutenção (Onde mexer?) 🛠️

O sistema foi feito para você **NÃO precisar ver código complicado** para mudar regras de negócio.

### "Quero aumentar o preço da limpeza" 💰
1.  Abra o arquivo: `src/config/businessRules.js`.
2.  Procure por `basePrices`.
3.  Altere o valor. Ex: mude `bedroom: 30.00` para `40.00`.
4.  Salve e faça deploy novamente (comando `vercel`).

### "Quero mudar a comissão do parceiro ou o sinal" 🤝
1.  No mesmo arquivo `src/config/businessRules.js`.
2.  Altere `downPaymentPercentage: 0.20` para `0.30` (30%).
3.  Altere `commissionPartner: 0.25` para `0.10`.

### "Quero mudar o texto do site" 📝
1.  Os textos da página principal estão em `src/app/page.tsx`.
2.  Os textos do formulário estão em `src/components/BookingForm.tsx`.

---

> [!NOTE]
> **Dica de Ouro:** Sempre teste no seu computador (`npm run dev`) antes de rodar o comando `vercel` para atualizar o site oficial.
