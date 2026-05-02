// backend/prisma/seed.js

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Paleta de cores por tipo de categoria
const colorPalette = {
  expense: {
    default: '#e74c3c',      // Vermelho padrão para despesas
    habitação: '#c0392b',     // Vermelho escuro
    transporte: '#e67e22',    // Laranja
    alimentação: '#f39c12',   // Amarelo dourado
    saúde: '#e91e63',         // Rosa
    educação: '#9b59b6',      // Roxo
    lazer: '#3498db',         // Azul
    compras: '#16a085',       // Verde água
    finanças: '#34495e',      // Cinza escuro
    outros: '#95a5a6'         // Cinza claro
  },
  income: {
    default: '#1e9e6a',       // Verde padrão para receitas
    trabalho: '#27ae60',      // Verde claro
    investimentos: '#2ecc71',  // Verde esmeralda
    outros: '#16a085'         // Verde água
  }
};

const defaultCategories = [
  // ===== DESPESAS (EXPENSES) =====
  
  // Habitação
  { name: 'Aluguel/Financiamento', type: 'expense', color: colorPalette.expense.habitação },
  { name: 'Condomínio', type: 'expense', color: colorPalette.expense.habitação },
  { name: 'Energia Elétrica', type: 'expense', color: colorPalette.expense.habitação },
  { name: 'Água', type: 'expense', color: colorPalette.expense.habitação },
  { name: 'Gás', type: 'expense', color: colorPalette.expense.habitação },
  { name: 'Internet/TV', type: 'expense', color: colorPalette.expense.habitação },
  { name: 'IPTU', type: 'expense', color: colorPalette.expense.habitação },
  
  // Transporte
  { name: 'Combustível', type: 'expense', color: colorPalette.expense.transporte },
  { name: 'Estacionamento', type: 'expense', color: colorPalette.expense.transporte },
  { name: 'Transporte Público', type: 'expense', color: colorPalette.expense.transporte },
  { name: 'Manutenção Veículo', type: 'expense', color: colorPalette.expense.transporte },
  { name: 'Seguro Automóvel', type: 'expense', color: colorPalette.expense.transporte },
  
  // Alimentação
  { name: 'Supermercado', type: 'expense', color: colorPalette.expense.alimentação },
  { name: 'Restaurante', type: 'expense', color: colorPalette.expense.alimentação },
  { name: 'Delivery', type: 'expense', color: colorPalette.expense.alimentação },
  { name: 'Lanches', type: 'expense', color: colorPalette.expense.alimentação },
  
  // Saúde
  { name: 'Farmácia', type: 'expense', color: colorPalette.expense.saúde },
  { name: 'Consultas Médicas', type: 'expense', color: colorPalette.expense.saúde },
  { name: 'Plano de Saúde', type: 'expense', color: colorPalette.expense.saúde },
  { name: 'Academia', type: 'expense', color: colorPalette.expense.saúde },
  
  // Educação
  { name: 'Cursos', type: 'expense', color: colorPalette.expense.educação },
  { name: 'Material Escolar', type: 'expense', color: colorPalette.expense.educação },
  { name: 'Mensalidades', type: 'expense', color: colorPalette.expense.educação },
  
  // Lazer
  { name: 'Cinema/Entretenimento', type: 'expense', color: colorPalette.expense.lazer },
  { name: 'Viagens', type: 'expense', color: colorPalette.expense.lazer },
  { name: 'Hobbies', type: 'expense', color: colorPalette.expense.lazer },
  
  // Compras
  { name: 'Roupas', type: 'expense', color: colorPalette.expense.compras },
  { name: 'Eletrônicos', type: 'expense', color: colorPalette.expense.compras },
  { name: 'Casa/Deco', type: 'expense', color: colorPalette.expense.compras },
  
  // Finanças
  { name: 'Empréstimos', type: 'expense', color: colorPalette.expense.finanças },
  { name: 'Cartão de Crédito', type: 'expense', color: colorPalette.expense.finanças },
  { name: 'Investimentos', type: 'expense', color: colorPalette.expense.finanças },
  
  // Outros
  { name: 'Presentes', type: 'expense', color: colorPalette.expense.outros },
  { name: 'Doações', type: 'expense', color: colorPalette.expense.outros },
  { name: 'Emergências', type: 'expense', color: colorPalette.expense.outros },
  { name: 'Variados', type: 'expense', color: colorPalette.expense.outros },
  
  // ===== RECEITAS (INCOME) =====
  
  // Trabalho
  { name: 'Salário', type: 'income', color: colorPalette.income.trabalho },
  { name: 'Freelance', type: 'income', color: colorPalette.income.trabalho },
  { name: 'Estágio', type: 'income', color: colorPalette.income.trabalho },
  { name: 'Plantão', type: 'income', color: colorPalette.income.trabalho },
  
  // Investimentos
  { name: 'Dividendos', type: 'income', color: colorPalette.income.investimentos },
  { name: 'Juros', type: 'income', color: colorPalette.income.investimentos },
  { name: 'Rendimentos', type: 'income', color: colorPalette.income.investimentos },
  
  // Outros
  { name: 'Vendas', type: 'income', color: colorPalette.income.outros },
  { name: 'Aluguel Recebido', type: 'income', color: colorPalette.income.outros },
  { name: 'Reembolsos', type: 'income', color: colorPalette.income.outros },
  { name: 'Presentes Recebidos', type: 'income', color: colorPalette.income.outros },
];

const main = async () => {
    console.log('Iniciando seed de categorias com cores...');
    
    for (const cat of defaultCategories) {
        await prisma.category.upsert({
            where: { name: cat.name },
            update: { 
                type: cat.type,
                color: cat.color 
            },
            create: {
                name: cat.name,
                type: cat.type,
                color: cat.color
            }
        });
    }
    
    console.log(`✅ ${defaultCategories.length} categorias processadas com cores!`);
}

const runMain = async () => {
    try {
        console.log('🌱 Iniciando o seed do banco de dados...');
        await main();
        console.log('✅ Seed concluído com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao executar o seed:', error);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
};

runMain();