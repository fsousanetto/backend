// Validações para os dados do perfil

export const profileValidations = {
  // Validação de dados pessoais básicos
  validateBasicInfo: (data) => {
    const errors = {};

    if (data.name && data.name.length < 2) {
      errors.name = 'Nome deve ter pelo menos 2 caracteres';
    }

    if (data.phone && !/^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(data.phone)) {
      errors.phone = 'Formato de telefone inválido. Use: (11) 99999-9999';
    }

    if (data.birthDate) {
      const birthDate = new Date(data.birthDate);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < 13 || age > 120) {
        errors.birthDate = 'Idade deve estar entre 13 e 120 anos';
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validação de informações profissionais
  validateProfessionalInfo: (data) => {
    const errors = {};

    if (data.monthlyIncome !== undefined && data.monthlyIncome < 0) {
      errors.monthlyIncome = 'Renda mensal não pode ser negativa';
    }

    if (data.dependents !== undefined && (data.dependents < 0 || data.dependents > 20)) {
      errors.dependents = 'Número de dependentes deve estar entre 0 e 20';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },
  
  validateFullProfile: (data) => {
    const errors = {};

    // Reutiliza as validações já existentes
    const basic = profileValidations.validateBasicInfo(data);
    const professional = profileValidations.validateProfessionalInfo(data);
    const financial = profileValidations.validateFinancialGoals(data);
    const interfaceSettings = profileValidations.validateInterfaceSettings(data);
    const avatar = profileValidations.validateAvatar(data);

    // Junta todos os erros
    Object.assign(errors, basic.errors, professional.errors, financial.errors, interfaceSettings.errors, avatar.errors);

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },


  // Validação de metas financeiras
  validateFinancialGoals: (data) => {
    const errors = {};

    if (data.monthlyBudget !== undefined && data.monthlyBudget < 0) {
      errors.monthlyBudget = 'Orçamento mensal não pode ser negativo';
    }

    if (data.currency && !['BRL', 'USD', 'EUR'].includes(data.currency)) {
      errors.currency = 'Moeda deve ser BRL, USD ou EUR';
    }

    if (data.financialGoals) {
      try {
        // Validar se é um JSON válido
        if (typeof data.financialGoals === 'string') {
          JSON.parse(data.financialGoals);
        }
      } catch (e) {
        errors.financialGoals = 'Formato de metas financeiras inválido';
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validação de configurações de interface
  validateInterfaceSettings: (data) => {
    const errors = {};

    if (data.theme && !['light', 'dark', 'auto'].includes(data.theme)) {
      errors.theme = 'Tema deve ser: light, dark ou auto';
    }

    if (data.language && !['pt-BR', 'en-US', 'es-ES'].includes(data.language)) {
      errors.language = 'Idioma deve ser: pt-BR, en-US ou es-ES';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validação de avatar
  validateAvatar: (data) => {
    const errors = {};

    if (data.avatar) {
      const urlRegex = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i;
      if (!urlRegex.test(data.avatar)) {
        errors.avatar = 'URL do avatar deve ser uma imagem válida (jpg, png, gif, webp)';
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validação de senha
  validatePassword: (currentPassword, newPassword) => {
    const errors = {};

    if (!currentPassword) {
      errors.currentPassword = 'Senha atual é obrigatória';
    }

    if (!newPassword) {
      errors.newPassword = 'Nova senha é obrigatória';
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9]).{6,}$/;
    if (newPassword && !passwordRegex.test(newPassword)) {
      errors.newPassword = 'Nova senha deve conter: 1 maiúscula, 1 especial, 1 número, mín. 6 caracteres';
    }

    if (newPassword && currentPassword && newPassword === currentPassword) {
      errors.newPassword = 'Nova senha deve ser diferente da senha atual';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
};

// Middleware de validação
export const validateProfileData = (validationType) => {
  return (req, res, next) => {
    let validation;

    switch (validationType) {
      case 'basic':
        validation = profileValidations.validateBasicInfo(req.body);
        break;
      case 'professional':
        validation = profileValidations.validateProfessionalInfo(req.body);
        break;
      case 'financial':
        validation = profileValidations.validateFinancialGoals(req.body);
        break;
      case 'interface':
        validation = profileValidations.validateInterfaceSettings(req.body);
        break;
      case 'avatar':
        validation = profileValidations.validateAvatar(req.body);
        break;
      case 'password':
        validation = profileValidations.validatePassword(req.body.currentPassword, req.body.newPassword);
        break;
      case 'full':
        validation = profileValidations.validateFullProfile(req.body);
        break;
      default:
        return next();
    }

    if (!validation.isValid) {
      return res.status(400).json({
        message: 'Dados inválidos',
        errors: validation.errors
      });
    }

    next();
  };
};
