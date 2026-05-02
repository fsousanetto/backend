# 📊 Organizador Financeiro - Backend API

> **API REST robusta e moderna para gerenciamento financeiro pessoal**  
> Construída com Node.js, Express, Prisma ORM e PostgreSQL

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-blue?style=flat-square&logo=express)
![Prisma](https://img.shields.io/badge/Prisma-ORM-brightgreen?style=flat-square&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18+-blue?style=flat-square&logo=postgresql)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange?style=flat-square&logo=jsonwebtokens)
![Status](https://img.shields.io/badge/Status-Produção-brightgreen?style=flat-square)

</div>

---

## 📋 Índice

- [🎯 Visão Geral](#-visão-geral)
- [🏗️ Arquitetura](#️-arquitetura)
- [🛠️ Tecnologias](#️-tecnologias)
- [⚙️ Instalação](#️-instalação)
- [🔧 Configuração](#-configuração)
- [🚀 Execução](#-execução)
- [📁 Estrutura do Projeto](#-estrutura-do-projeto)
- [🌐 Endpoints da API](#-endpoints-da-api)
- [🔐 Autenticação](#-autenticação)
- [📊 Modelos de Dados](#-modelos-de-dados)
- [🎨 Categorias com Cores](#-categorias-com-cores)

---

## 🎯 Visão Geral

O **Organizador Financeiro Backend** é uma API REST completa para gerenciamento de finanças pessoais, oferecendo:

- 👤 **Gestão de Usuários** - Cadastro, autenticação e perfil completo
- 💳 **Transações Financeiras** - Receitas e despesas detalhadas
- 🏷️ **Categorização Inteligente** - Organização por categorias com cores personalizáveis
- 💰 **Carteira Digital** - Controle de saldo e histórico
- 🔐 **Segurança Avançada** - JWT, refresh tokens, Firebase OAuth2
- 📊 **Relatórios** - Análises e estatísticas financeiras
- 🎨 **Sistema de Cores** - Visualização diferenciada por categoria

---

## 🏗️ Arquitetura

### **Padrão MVC (Model-View-Controller)**

```bsh
📦 backend/

├── 🎮 controllers/ # Lógica de negócio
│ ├── authController.js
│ ├── userController.js
│ ├── transactionsController.js
│ ├── categoryController.js
│ ├── walletController.js
│ └── profileController.js
├── 🛣️ routes/ # Definição de rotas
│ ├── authRoutes.js
│ ├── userRoutes.js
│ ├── transactionRoutes.js
│ ├── categoriesRoutes.js
│ ├── walletRoutes.js
│ ├── profileRoutes.js
│ └── routes.js
├── 🔐 middlewares/ # Autenticação e validações
│ ├── authMiddleware.js
│ └── profileValidation.js
├── 🗄️ prisma/ # Schema e migrations
│ ├── schema.prisma
│ ├── seed.js
│ └── migrations/
└── 📄 server.js # Entry point
```

### **Princípios Aplicados:**

- ✅ **Separação de Responsabilidades**
- ✅ **RESTful API Design**
- ✅ **Middleware Pattern**
- ✅ **Error Handling Centralizado**
- ✅ **Validação de Dados**
- ✅ **Segurança por Camadas**

---

## 🛠️ Tecnologias

### **Core Stack:**

- 🟢 **Node.js** `18+` - Runtime JavaScript
- ⚡ **Express.js** `4.x` - Framework web minimalista
- 🔷 **Prisma ORM** `6.x` - Modern database toolkit
- 🐘 **PostgreSQL** `18+` - Banco de dados relacional (via Docker)

### **Segurança:**

- 🔑 **JWT** - JSON Web Tokens para autenticação
- 🔐 **bcryptjs** - Hash seguro de senhas (10 rounds)
- 🛡️ **Helmet.js** - Security headers HTTP
- 🌐 **CORS** - Cross-Origin Resource Sharing configurado
- 🔥 **Firebase OAuth2** - Login social com Google

### **Desenvolvimento:**

- 🔄 **Nodemon** - Auto-reload em desenvolvimento
- 🧪 **Jest** - Framework de testes
- 📝 **dotenv** - Gerenciamento de variáveis de ambiente
- 🔧 **Supertest** - Testes de API
- 🐳 **Docker** - Containerização do PostgreSQL

---

## ⚙️ Instalação

### **Pré-requisitos:**

- Node.js 18+ instalado
- Docker e Docker Compose instalados
- Git para versionamento

### **1. Clone o repositório:**

```bash
git clone https://github.com/fsousanetto/organizador-financeiro.git
cd organizador-financeiro/backend
```

### **2. Instale as dependências:**

```bash
npm install
```

### **3. Configure o arquivo .env:**

```bash
# Copiar o arquivo de exemplo
cp .example.env .env
```

Edite o arquivo `.env`:

```bash
# Servidor
PORT=3333

# Banco de Dados (Docker Compose)
DATABASE_URL="postgresql://postgres:123456@localhost:5433/organizadorFinanceiro"

# Autenticação JWT (USE CHAVES FORTES EM PRODUÇÃO!)
JWT_SECRET="sua_chave_secreta_jwt_super_segura_aqui_altere_em_producao"
JWT_REFRESH_SECRET="sua_chave_refresh_super_segura_aqui_altere_em_producao"

# Google OAuth2 (Firebase)
GOOGLE_CLIENT_ID="seu-google-client-id.apps.googleusercontent.com"

# SSL
NODE_TLS_REJECT_UNAUTHORIZED=0
```

### **4. Inicie o banco de dados (Docker):**

```bash
docker-compose up -d
```

### **5. Configure o Prisma:**

```bash
# Gerar o client do Prisma
npm run prisma:generate

# Executar as migrations
npm run prisma:migrate

# Popular o banco com categorias padrão (RECOMENDADO)
npm run seed
```

---

## 🚀 Execução

### **Desenvolvimento:**

```bash
npm run dev
```

> Servidor rodando em: `http://localhost:3333`

### **Produção:**

```bash
npm start
```

### **Prisma Studio (Interface visual do DB):**

```bash
npm run prisma:studio
```

Acesse: `http://localhost:5555`

---

## 🌐 Endpoints da API

### 🔐 **Autenticação**

| Método | Endpoint            | Descrição              | Autenticação |
| ------ | ------------------- | ---------------------- | ------------ |
| `POST` | `/api/auth/login`   | Login com email/senha  | ✅           |
| `POST` | `/api/auth/google`  | Login com Google OAuth | ✅           |
| `POST` | `/api/auth/refresh` | Renovar JWT token      | ❌           |
| `POST` | `/api/auth/logout`  | Logout do usuário      | ✅           |

### 👤 **Usuários**

| Método | Endpoint         | Descrição               | Autenticação |
| ------ | ---------------- | ----------------------- | ------------ |
| `GET`  | `/api/users/me`  | Dados do usuário logado | ✅           |
| `PUT`  | `/api/users/:id` | Atualizar usuário       | ✅           |

### 🏷️ **Categorias**

| Método   | Endpoint              | Descrição                  | Autenticação |
| -------- | --------------------- | -------------------------- | ------------ |
| `GET`    | `/api/categories`     | Listar todas as categorias | ✅           |
| `POST`   | `/api/categories`     | Criar nova categoria       | ✅           |
| `PUT`    | `/api/categories/:id` | Atualizar categoria        | ✅           |
| `DELETE` | `/api/categories/:id` | Remover categoria          | ✅           |

**🎨 Categorias incluem sistema de cores personalizáveis!**

### 💳 **Transações**

| Método   | Endpoint                          | Descrição                        | Autenticação |
| -------- | --------------------------------- | -------------------------------- | ------------ |
| `GET`    | `/api/transactions`               | Listar transações do usuário     | ✅           |
| `GET`    | `/api/transactions/recent`        | Últimas 5 transações             | ✅           |
| `GET`    | `/api/transactions/history`       | Histórico agrupado por categoria | ✅           |
| `GET`    | `/api/transactions/total-income`  | Total de receitas                | ✅           |
| `GET`    | `/api/transactions/total-expense` | Total de despesas                | ✅           |
| `POST`   | `/api/transactions`               | Criar nova transação             | ✅           |
| `PUT`    | `/api/transactions/:id`           | Atualizar transação              | ✅           |
| `DELETE` | `/api/transactions/:id`           | Remover transação                | ✅           |

### 💰 **Carteira**

| Método | Endpoint              | Descrição                         | Autenticação |
| ------ | --------------------- | --------------------------------- | ------------ |
| `GET`  | `/api/wallet/balance` | Saldo atual (receitas - despesas) | ✅           |

### 👤 **Perfil**

| Método   | Endpoint                     | Descrição                           | Autenticação |
| -------- | ---------------------------- | ----------------------------------- | ------------ |
| `GET`    | `/api/profile`               | Perfil completo com estatísticas    | ✅           |
| `PUT`    | `/api/profile/basic`         | Atualizar informações básicas       | ✅           |
| `PUT`    | `/api/profile/professional`  | Atualizar informações profissionais | ✅           |
| `PUT`    | `/api/profile/financial`     | Atualizar metas financeiras         | ✅           |
| `PUT`    | `/api/profile/notifications` | Configurar notificações             | ✅           |
| `PUT`    | `/api/profile/interface`     | Preferências de interface           | ✅           |
| `PUT`    | `/api/profile/avatar`        | Atualizar avatar                    | ✅           |
| `PUT`    | `/api/profile/password`      | Alterar senha                       | ✅           |
| `DELETE` | `/api/profile/account`       | Deletar conta                       | ✅           |

---

## 🔐 Autenticação

### **Sistema de Autenticação JWT**

O sistema utiliza **JSON Web Tokens (JWT)** com **Refresh Tokens**:

```javascript
// Headers para rotas protegidas
{
  "Authorization": "Bearer <access_token>"
}
```

### **Fluxo de Autenticação:**

1. **Login**: `POST /api/auth/login` ou `/api/auth/google`
2. **Receber Tokens**:
   - Access Token (expira em 1h)
   - Refresh Token (expira em 7d)
3. **Usar Access Token**: Incluir em todas as requisições protegidas
4. **Renovar Token**: `POST /api/auth/refresh` quando o access token expirar

### **Autenticação Google (Firebase OAuth2):**

```http
POST /api/auth/google
Content-Type: application/json

{
  "idToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImtpZ..."
}
```

**Resposta:**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "def50200a1b2c3d4...",
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@gmail.com"
  }
}
```

---

## 📊 Modelos de Dados

### **👤 User (Usuário)**

```typescript
{
  id: string                    // UUID único
  name: string                  // Nome completo
  email: string @unique         // Email único
  password: string              // Hash bcrypt (10 rounds)
  phone?: string                // Telefone
  avatar?: string               // URL do avatar
  isActive: boolean             // Status ativo/inativo
  createdAt: DateTime           // Data de criação

  // Informações pessoais
  birthDate?: DateTime
  occupation?: string
  company?: string
  monthlyIncome?: Float
  dependents: Int               // Padrão: 0

  // Localização
  city?: string
  state?: string
  country: string               // Padrão: "Brasil"

  // Preferências financeiras
  currency: string              // Padrão: "BRL"
  monthlyBudget?: Float
  financialGoals?: Json

  // Notificações
  emailNotifications: Boolean   // Padrão: true
  pushNotifications: Boolean    // Padrão: true
  weeklyReports: Boolean        // Padrão: true
  monthlyReports: Boolean       // Padrão: true

  // Interface
  theme: string                 // Padrão: "light"
  language: string              // Padrão: "pt-BR"
}
```

### **🏷️ Category (Categoria)**

```typescript
{
  id: string; // UUID único
  name: string; // Nome da categoria @unique
  type: string; // "income" | "expense" (padrão: expense)
  color: string; // Cor em hexadecimal (ex: #1e9e6a)
  createdAt: DateTime; // Data de criação
}
```

### **💳 Transaction (Transação)**

```typescript
{
  id: string            // UUID único
  userId: string        // FK para User
  categoryId: string    // FK para Category
  type: string          // "income" | "expense" (padrão: expense)
  amount: Float         // Valor da transação
  description?: string  // Descrição opcional
  date: DateTime        // Data da transação

  // Relacionamentos
  user: User
  category: Category
}
```

### **🔑 RefreshToken**

```typescript
{
  id: string         // UUID único
  userId: string     // FK para User @unique
  token: string      // Token único @unique
  createdAt: DateTime
  updatedAt: DateTime @updatedAt

  // Relacionamento
  user: User @relation("UserRefreshToken", onDelete: Cascade)
}
```

---

## 🎨 Categorias com Cores

O sistema inclui **42+ categorias pré-configuradas** com cores organizadas por grupo:

### **📉 Categorias de Despesas (Expense):**

| Grupo           | Cores                     |
| --------------- | ------------------------- |
| **Habitação**   | #c0392b (Vermelho escuro) |
| **Transporte**  | #e67e22 (Laranja)         |
| **Alimentação** | #f39c12 (Amarelo dourado) |
| **Saúde**       | #e91e63 (Rosa)            |
| **Educação**    | #9b59b6 (Roxo)            |
| **Lazer**       | #3498db (Azul)            |
| **Compras**     | #16a085 (Verde água)      |
| **Finanças**    | #34495e (Cinza escuro)    |
| **Outros**      | #95a5a6 (Cinza claro)     |

### **📈 Categorias de Receitas (Income):**

| Grupo             | Cores                     |
| ----------------- | ------------------------- |
| **Trabalho**      | #27ae60 (Verde claro)     |
| **Investimentos** | #2ecc71 (Verde esmeralda) |
| **Outros**        | #16a085 (Verde água)      |

### **Popular categorias:**

```bash
npm run seed
```

Isso cria:

- ✅ **31 categorias de despesas** (desde Habitação até Variados)
- ✅ **11 categorias de receitas** (desde Salário até Presentes Recebidos)

---

## 📚 Scripts Disponíveis

| Script              | Comando                   | Descrição                          |
| ------------------- | ------------------------- | ---------------------------------- |
| **Dev**             | `npm run dev`             | Servidor com nodemon (auto-reload) |
| **Start**           | `npm start`               | Servidor produção                  |
| **Test**            | `npm test`                | Executar testes com coverage       |
| **Prisma Generate** | `npm run prisma:generate` | Gerar cliente Prisma               |
| **Prisma Migrate**  | `npm run prisma:migrate`  | Criar nova migration               |
| **Prisma Deploy**   | `npm run prisma:deploy`   | Aplicar migrations em produção     |
| **Prisma Studio**   | `npm run prisma:studio`   | Interface visual do DB             |
| **Seed**            | `npm run seed`            | Popular categorias padrão          |

---

## 🔒 Segurança

### **Medidas Implementadas:**

- 🛡️ **Helmet.js** - Security headers HTTP
- 🌐 **CORS** - Configurado para `localhost:4200` e `localhost:3000`
- 🔐 **bcryptjs** - Hash de senhas (10 rounds)
- 🔑 **JWT** - Tokens com expiração configurável
- ✅ **Validação** - Inputs sanitizados e validados
- 🔥 **Firebase OAuth2** - Login social seguro com Google
- 🔄 **Refresh Tokens** - Renovação automática de sessão

### **Middleware de Autenticação:**

```javascript
// Todas as rotas (exceto auth) são protegidas
router.use('/api/*', authMiddleware);

// authMiddleware verifica:
1. Token JWT válido
2. Token não expirado
3. Injeção automática de userId e userName no req
```

---

## 🚀 Deploy em Produção

### **Comandos de Deploy:**

```bash
# 1. Instalar dependências de produção
npm ci --only=production

# 2. Gerar cliente Prisma
npm run prisma:generate

# 3. Executar migrations
npm run prisma:deploy

# 4. Popular categorias padrão
npm run seed

# 5. Iniciar aplicação
npm start
```

### **Variáveis de Ambiente Produção:**

```bash
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@host:port/db?sslmode=require"
JWT_SECRET="chave_super_secreta_producao_62_caracteres_minimo"
JWT_REFRESH_SECRET="chave_refresh_super_secreta_producao_62_caracteres_minimo"
GOOGLE_CLIENT_ID="seu-google-client-id-producao.apps.googleusercontent.com"
PORT=3333
```

### **Docker Compose Produção:**

```yaml
# Ajustar para usar PostgreSQL com volume persistente
# Configurar backup automático
# Usar secrets para senhas
# Habilitar SSL/TLS
```

---

## 📖 Exemplos de Uso

### **Login com Email/Senha:**

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@email.com",
  "password": "MinhaSenha123!"
}
```

### **Criar Transação:**

```http
POST /api/transactions
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

{
  "type": "expense",
  "category": "uuid-da-categoria",
  "amount": 127.50,
  "date": "2025-11-01",
  "description": "Supermercado Pão de Açúcar"
}
```

### **Consultar Saldo:**

```http
GET /api/wallet/balance
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Resposta:**

```json
{
  "balance": 2750.25
}
```

### **Listar Categorias:**

```http
GET /api/categories
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Resposta:**

```json
[
  {
    "id": "uuid",
    "name": "Supermercado",
    "type": "expense",
    "color": "#f39c12",
    "createdAt": "2025-11-01T10:00:00.000Z"
  },
  {
    "id": "uuid-2",
    "name": "Salário",
    "type": "income",
    "color": "#27ae60",
    "createdAt": "2025-11-01T10:00:00.000Z"
  }
]
```

---

## 🤝 Contribuição

Sinta-se à vontade para contribuir!

1. **Fork** o repositório
2. Crie uma **branch** (`git checkout -b feature/nova-funcionalidade`)
3. **Commit** suas mudanças (`git commit -m 'feat: nova funcionalidade'`)
4. **Push** para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um **Pull Request**

---

## 📄 Licença

MIT License - Veja o arquivo LICENSE para mais detalhes.

---

<div align="center">

🌟 Desenvolvido com 💜 por [Francisco Moreira](https://github.com/fsousanetto) 🌟

</div>
