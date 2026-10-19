# 🛍️ Ecommerce Products

Aplicação web de e-commerce desenvolvida com React e TypeScript, com listagem de produtos e gerenciamento compartilhado do estado de produtos e do carrinho de compras.

## 🚀 Demonstração

**[Acessar Ecommerce Products](https://ecommerce-products-max.vercel.app/)**

## ✨ Funcionalidades

- Exibição de produtos obtidos de uma API local.
- Gerenciamento compartilhado dos dados dos produtos.
- Gerenciamento do estado do carrinho de compras.
- Navegação entre páginas com React Router DOM.
- Interface estilizada com Tailwind CSS.
- Ícones com Lucide React.

## 🛠️ Tecnologias utilizadas

- React
- TypeScript
- Tailwind CSS
- React Router DOM
- Context API
- Fetch API
- JSON Server
- Lucide React
- Vite

## 📸 Captura de tela

![Interface do Ecommerce Products](./ecommerceProducts.png)

## ⚙️ Como executar localmente

### Pré-requisitos

- Node.js
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/maxsueldev/Ecommerce-Products.git
```

### 2. Entre na pasta do projeto

```bash
cd Ecommerce-Products
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie a API local de produtos

Em um terminal, execute:

```bash
npm run server
```

O JSON Server disponibiliza os dados definidos em `data/products.json` na porta `8000`.

Mantenha esse terminal aberto enquanto utiliza a aplicação localmente.

### 5. Inicie a aplicação React

Abra outro terminal na pasta do projeto e execute:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local da aplicação.

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run server` | Inicia o JSON Server na porta 8000. |
| `npm run build` | Verifica os tipos e gera a versão de produção. |
| `npm run lint` | Executa o ESLint. |
| `npm run preview` | Permite visualizar localmente a versão compilada. |

## 🎯 Objetivo do projeto

Projeto pessoal de estudo e prática de desenvolvimento Front-End, com foco em React, TypeScript, gerenciamento de estado, consumo de dados e construção de interfaces para e-commerce.
