import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Obter perfil completo do usuário
const getProfile = async (req, res) => {
    try {
        const userId = req.userId;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                lastname: true,
                email: true,
                phone: true,
                avatar: true,
                birthDate: true,
                occupation: true,
                company: true,
                monthlyIncome: true,
                dependents: true,
                city: true,
                state: true,
                country: true,
                currency: true,
                monthlyBudget: true,
                financialGoals: true,
                emailNotifications: true,
                pushNotifications: true,
                weeklyReports: true,
                monthlyReports: true,
                theme: true,
                language: true,
                createdAt: true,
                isActive: true
            }
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        // Calcular estatísticas do usuário
        const stats = await getUserStats(userId);

        res.status(200).json({ 
            user: {
                ...user,
                stats
            }
        });
    } catch (error) {
        console.error('Erro ao buscar perfil:', error);
        res.status(500).json({ message: 'Erro ao buscar perfil do usuário' });
    }
};

// Atualizar informações pessoais básicas
const updateBasicInfo = async (req, res) => {
    try {
        const userId = req.userId;
        const { 
            name, 
            phone, 
            birthDate, 
            city, 
            state, 
            country 
        } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(name && { name }),
                ...(phone && { phone }),
                ...(birthDate && { birthDate: new Date(birthDate) }),
                ...(city && { city }),
                ...(state && { state }),
                ...(country && { country })
            },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                birthDate: true,
                city: true,
                state: true,
                country: true
            }
        });

        res.status(200).json({ 
            message: 'Informações básicas atualizadas com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar informações básicas:', error);
        res.status(500).json({ message: 'Erro ao atualizar informações básicas' });
    }
};

// Atualizar informações profissionais
const updateProfessionalInfo = async (req, res) => {
    try {
        const userId = req.userId;
        const { 
            occupation, 
            company, 
            monthlyIncome, 
            dependents 
        } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(occupation && { occupation }),
                ...(company && { company }),
                ...(monthlyIncome !== undefined && { monthlyIncome: parseFloat(monthlyIncome) }),
                ...(dependents !== undefined && { dependents: parseInt(dependents) })
            },
            select: {
                id: true,
                occupation: true,
                company: true,
                monthlyIncome: true,
                dependents: true
            }
        });

        res.status(200).json({ 
            message: 'Informações profissionais atualizadas com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar informações profissionais:', error);
        res.status(500).json({ message: 'Erro ao atualizar informações profissionais' });
    }
};

// Atualizar metas financeiras
const updateFinancialGoals = async (req, res) => {
    try {
        const userId = req.userId;
        const { 
            monthlyBudget, 
            financialGoals, 
            currency 
        } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(monthlyBudget !== undefined && { monthlyBudget: parseFloat(monthlyBudget) }),
                ...(financialGoals && { financialGoals }),
                ...(currency && { currency })
            },
            select: {
                id: true,
                monthlyBudget: true,
                financialGoals: true,
                currency: true
            }
        });

        res.status(200).json({ 
            message: 'Metas financeiras atualizadas com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar metas financeiras:', error);
        res.status(500).json({ message: 'Erro ao atualizar metas financeiras' });
    }
};

// Atualizar preferências de notificação
const updateNotificationSettings = async (req, res) => {
    try {
        const userId = req.userId;
        const { 
            emailNotifications, 
            pushNotifications, 
            weeklyReports, 
            monthlyReports 
        } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(emailNotifications !== undefined && { emailNotifications }),
                ...(pushNotifications !== undefined && { pushNotifications }),
                ...(weeklyReports !== undefined && { weeklyReports }),
                ...(monthlyReports !== undefined && { monthlyReports })
            },
            select: {
                id: true,
                emailNotifications: true,
                pushNotifications: true,
                weeklyReports: true,
                monthlyReports: true
            }
        });

        res.status(200).json({ 
            message: 'Preferências de notificação atualizadas com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar preferências de notificação:', error);
        res.status(500).json({ message: 'Erro ao atualizar preferências de notificação' });
    }
};

// Atualizar preferências de interface
const updateInterfaceSettings = async (req, res) => {
    try {
        const userId = req.userId;
        const { theme, language } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(theme && { theme }),
                ...(language && { language })
            },
            select: {
                id: true,
                theme: true,
                language: true
            }
        });

        res.status(200).json({ 
            message: 'Preferências de interface atualizadas com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar preferências de interface:', error);
        res.status(500).json({ message: 'Erro ao atualizar preferências de interface' });
    }
};

// Atualizar avatar
const updateAvatar = async (req, res) => {
    try {
        const userId = req.userId;
        const { avatar } = req.body;

        if (!avatar) {
            return res.status(400).json({ message: 'URL do avatar é obrigatória' });
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: { avatar },
            select: {
                id: true,
                name: true,
                avatar: true
            }
        });

        res.status(200).json({ 
            message: 'Avatar atualizado com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar avatar:', error);
        res.status(500).json({ message: 'Erro ao atualizar avatar' });
    }
};

// Alterar senha
const changePassword = async (req, res) => {
    try {
        const userId = req.userId;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: 'Senha atual e nova senha são obrigatórias' });
        }

        // Validar nova senha
        const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9]).{6,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({ 
                message: 'A nova senha deve conter: 1 letra maiúscula, 1 caractere especial, 1 número e ter no mínimo 6 caracteres' 
            });
        }

        // Buscar usuário atual
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { password: true }
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        // Verificar senha atual
        const isValidPassword = await bcrypt.compare(currentPassword, user.password);
        if (!isValidPassword) {
            return res.status(400).json({ message: 'Senha atual incorreta' });
        }

        // Criptografar nova senha
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);

        // Atualizar senha
        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedNewPassword }
        });

        res.status(200).json({ message: 'Senha alterada com sucesso' });
    } catch (error) {
        console.error('Erro ao alterar senha:', error);
        res.status(500).json({ message: 'Erro ao alterar senha' });
    }
};

// Função auxiliar para calcular estatísticas do usuário
const getUserStats = async (userId) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { createdAt: true }
        });

        const totalTransactions = await prisma.transaction.count({
            where: { userId }
        });

        const totalIncome = await prisma.transaction.aggregate({
            where: { 
                userId,
                type: 'income'
            },
            _sum: { amount: true }
        });

        const totalExpense = await prisma.transaction.aggregate({
            where: { 
                userId,
                type: 'expense'
            },
            _sum: { amount: true }
        });

        const currentBalance = (totalIncome._sum.amount || 0) - (totalExpense._sum.amount || 0);

        // Calcular dias como usuário
        const daysSinceRegistration = Math.floor(
            (new Date() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24)
        );

        // Categoria mais utilizada
        const mostUsedCategory = await prisma.transaction.groupBy({
            by: ['categoryId'],
            where: { userId },
            _count: { categoryId: true },
            orderBy: { _count: { categoryId: 'desc' } },
            take: 1
        });

        let mostUsedCategoryName = null;
        if (mostUsedCategory.length > 0) {
            const category = await prisma.category.findUnique({
                where: { id: mostUsedCategory[0].categoryId },
                select: { name: true }
            });
            mostUsedCategoryName = category?.name;
        }

        return {
            totalTransactions,
            totalIncome: totalIncome._sum.amount || 0,
            totalExpense: totalExpense._sum.amount || 0,
            currentBalance,
            daysSinceRegistration,
            mostUsedCategory: mostUsedCategoryName
        };
    } catch (error) {
        console.error('Erro ao calcular estatísticas:', error);
        return {
            totalTransactions: 0,
            totalIncome: 0,
            totalExpense: 0,
            currentBalance: 0,
            daysSinceRegistration: 0,
            mostUsedCategory: null
        };
    }
};

// Deletar conta do usuário
const deleteAccount = async (req, res) => {
    try {
        const userId = req.userId;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ message: 'Senha é obrigatória para deletar a conta' });
        }

        // Verificar senha
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { password: true }
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(400).json({ message: 'Senha incorreta' });
        }

        // Deletar todas as transações do usuário primeiro
        await prisma.transaction.deleteMany({
            where: { userId }
        });

        // Deletar refresh tokens
        await prisma.refreshToken.deleteMany({
            where: { userId }
        });

        // Deletar usuário
        await prisma.user.delete({
            where: { id: userId }
        });

        res.status(200).json({ message: 'Conta deletada com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar conta:', error);
        res.status(500).json({ message: 'Erro ao deletar conta' });
    }
};

const updateFullProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const updatedProfile = await prisma.user.update({
      where: { id: userId },
      data: req.body,
    });
    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar perfil completo', error });
  }
};


export {
    getProfile,
    updateBasicInfo,
    updateProfessionalInfo,
    updateFinancialGoals,
    updateNotificationSettings,
    updateInterfaceSettings,
    updateAvatar,
    updateFullProfile,
    changePassword,
    deleteAccount
};