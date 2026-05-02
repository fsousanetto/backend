# 👤 API de Perfil do Usuário

## 📋 Visão Geral

A API de perfil permite gerenciar todas as informações pessoais e configurações do usuário de forma modular e segura.

## 🔐 Autenticação

Todas as rotas requerem autenticação JWT:
```
Authorization: Bearer <jwt_token>
```

---

## 📌 Endpoints Disponíveis

### **GET /api/profile**
Obtém o perfil completo do usuário com estatísticas.

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@email.com",
    "phone": "(11) 99999-9999",
    "avatar": "https://...",
    "birthDate": "1990-05-15T00:00:00.000Z",
    "occupation": "Desenvolvedor",
    "company": "Tech Solutions",
    "monthlyIncome": 8500.00,
    "dependents": 2,
    "city": "São Paulo",
    "state": "SP",
    "country": "Brasil",
    "currency": "BRL",
    "monthlyBudget": 6000.00,
    "financialGoals": {...},
    "emailNotifications": true,
    "pushNotifications": true,
    "weeklyReports": false,
    "monthlyReports": true,
    "theme": "dark",
    "language": "pt-BR",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "isActive": true,
    "stats": {
      "totalTransactions": 150,
      "totalIncome": 25000.00,
      "totalExpense": 18000.00,
      "currentBalance": 7000.00,
      "daysSinceRegistration": 45,
      "mostUsedCategory": "Alimentação"
    }
  }
}
```

---

### **PUT /api/profile/basic**
Atualiza informações pessoais básicas.

**Body:**
```json
{
  "name": "João Silva Santos",
  "phone": "(11) 99999-9999",
  "birthDate": "1990-05-15",
  "city": "São Paulo",
  "state": "SP",
  "country": "Brasil"
}
```

**Validações:**
- `name`: mínimo 2 caracteres
- `phone`: formato (XX) XXXXX-XXXX
- `birthDate`: idade entre 13-120 anos

---

### **PUT /api/profile/professional**
Atualiza informações profissionais.

**Body:**
```json
{
  "occupation": "Desenvolvedor Full Stack",
  "company": "Tech Solutions LTDA",
  "monthlyIncome": 8500.00,
  "dependents": 2
}
```

**Validações:**
- `monthlyIncome`: deve ser ≥ 0
- `dependents`: entre 0-20

---

### **PUT /api/profile/financial**
Atualiza metas e configurações financeiras.

**Body:**
```json
{
  "monthlyBudget": 6000.00,
  "currency": "BRL",
  "financialGoals": {
    "emergencyFund": {
      "target": 50000,
      "current": 15000,
      "deadline": "2025-12-31"
    },
    "vacation": {
      "target": 10000,
      "current": 3500,
      "deadline": "2025-07-01"
    }
  }
}
```

**Validações:**
- `monthlyBudget`: deve ser ≥ 0
- `currency`: BRL, USD ou EUR
- `financialGoals`: JSON válido

---

### **PUT /api/profile/notifications**
Atualiza preferências de notificação.

**Body:**
```json
{
  "emailNotifications": true,
  "pushNotifications": true,
  "weeklyReports": false,
  "monthlyReports": true
}
```

---

### **PUT /api/profile/interface**
Atualiza preferências de interface.

**Body:**
```json
{
  "theme": "dark",
  "language": "pt-BR"
}
```

**Validações:**
- `theme`: light, dark ou auto
- `language`: pt-BR, en-US ou es-ES

---

### **PUT /api/profile/avatar**
Atualiza avatar do usuário.

**Body:**
```json
{
  "avatar": "https://example.com/avatar.jpg"
}
```

**Validações:**
- URL válida com extensão de imagem (jpg, png, gif, webp)

---

### **PUT /api/profile/password**
Altera senha do usuário.

**Body:**
```json
{
  "currentPassword": "senhaAtual123!",
  "newPassword": "novaSenha456@"
}
```

**Validações:**
- Nova senha: 1 maiúscula, 1 especial, 1 número, mín. 6 caracteres
- Nova senha deve ser diferente da atual

---

### **DELETE /api/profile/account**
Deleta permanentemente a conta do usuário.

**Body:**
```json
{
  "password": "senhaAtual123!"
}
```

**⚠️ ATENÇÃO:** Esta ação é irreversível e remove:
- Dados do usuário
- Todas as transações
- Tokens de autenticação

---

## 🛡️ Códigos de Status

| Código | Descrição |
|--------|-----------|
| `200` | Sucesso |
| `400` | Dados inválidos |
| `401` | Não autorizado |
| `404` | Usuário não encontrado |
| `500` | Erro interno do servidor |

---

## 📊 Estatísticas Calculadas

As estatísticas são calculadas automaticamente e incluem:

- **totalTransactions**: Total de transações
- **totalIncome**: Soma de todas as receitas
- **totalExpense**: Soma de todas as despesas  
- **currentBalance**: Saldo atual (receitas - despesas)
- **daysSinceRegistration**: Dias desde o cadastro
- **mostUsedCategory**: Categoria mais utilizada

---

## 💡 Exemplos de Uso

### **Atualizar perfil completo:**
```javascript
// 1. Informações básicas
await fetch('/api/profile/basic', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer ' + token,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'João Silva Santos',
    phone: '(11) 99999-9999',
    city: 'São Paulo'
  })
});

// 2. Informações profissionais
await fetch('/api/profile/professional', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer ' + token,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    occupation: 'Desenvolvedor',
    monthlyIncome: 8500
  })
});

// 3. Metas financeiras
await fetch('/api/profile/financial', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer ' + token,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    monthlyBudget: 6000,
    financialGoals: {
      emergencyFund: { target: 50000, current: 15000 }
    }
  })
});
```

---

## 🔍 Campos Opcionais vs Obrigatórios

### **Campos Obrigatórios:**
- `name` (herdado do registro)
- `email` (herdado do registro)

### **Campos Opcionais:**
- Todos os outros campos são opcionais
- Valores `null` ou `undefined` são aceitos
- Campos não enviados mantêm valor atual

---

## 🚀 Próximas Funcionalidades

- [ ] Upload de avatar via multipart/form-data
- [ ] Histórico de alterações do perfil
- [ ] Backup/export de dados pessoais
- [ ] Two-factor authentication
- [ ] Integração com redes sociais
- [ ] Configurações de privacidade avançadas
