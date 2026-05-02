// Exemplo de payload para testar os endpoints de perfil

// GET /api/profile - Obter perfil completo
// Headers: Authorization: Bearer <jwt_token>

// PUT /api/profile/basic - Atualizar informações básicas
{
  "name": "João Silva Santos",
  "phone": "(11) 99999-9999",
  "birthDate": "1990-05-15",
  "city": "São Paulo",
  "state": "SP",
  "country": "Brasil"
}

// PUT /api/profile/professional - Atualizar informações profissionais
{
  "occupation": "Desenvolvedor Full Stack",
  "company": "Tech Solutions LTDA",
  "monthlyIncome": 8500.00,
  "dependents": 2
}

// PUT /api/profile/financial - Atualizar metas financeiras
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
    },
    "investment": {
      "target": 100000,
      "current": 25000,
      "deadline": "2027-01-01"
    }
  }
}

// PUT /api/profile/notifications - Atualizar preferências de notificação
{
  "emailNotifications": true,
  "pushNotifications": true,
  "weeklyReports": false,
  "monthlyReports": true
}

// PUT /api/profile/interface - Atualizar preferências de interface
{
  "theme": "dark",
  "language": "pt-BR"
}

// PUT /api/profile/avatar - Atualizar avatar
{
  "avatar": "https://example.com/avatars/user123.jpg"
}

// PUT /api/profile/password - Alterar senha
{
  "currentPassword": "senhaAtual123!",
  "newPassword": "novaSenha456@"
}

// DELETE /api/profile/account - Deletar conta
{
  "password": "senhaAtual123!"
}
