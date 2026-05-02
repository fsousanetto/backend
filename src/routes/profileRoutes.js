import express from 'express';
import {
    getProfile,
    updateBasicInfo,
    updateFullProfile,
    updateProfessionalInfo,
    updateFinancialGoals,
    updateNotificationSettings,
    updateInterfaceSettings,
    updateAvatar,
    changePassword,
    deleteAccount
} from '../controllers/profileController.js';
import { validateProfileData } from '../middlewares/profileValidation.js';

const router = express.Router();

// Perfil completo
router.get('/', getProfile);

// Atualizações específicas
router.patch('/basic', updateBasicInfo);
router.patch('/professional', updateProfessionalInfo);
router.patch('/financial', updateFinancialGoals);
router.patch('/notifications', updateNotificationSettings);
router.patch('/interface', updateInterfaceSettings);
router.patch('/avatar', updateAvatar);

// Atualização completa
router.patch('/full', updateFullProfile);

// Alterar senha
router.patch('/password', changePassword);

// Deletar conta
router.delete('/', deleteAccount);

export default router;
