
# 🚀 Conector Customizado para n8n – Random Number Generator

Este repositório contém um **Custom Node** para o [n8n](https://n8n.io/), chamado **Random**, que gera um número aleatório entre um valor mínimo e máximo usando a API [Random.org](https://www.random.org/).

---

## 📌 Funcionalidades

- Node personalizado chamado **Random**.
- Operação: **True Random Number Generator**.
- Inputs:  
  - **Min** (mínimo, inteiro, obrigatório)  
  - **Max** (máximo, inteiro, obrigatório)  
- Saída: número aleatório entre **Min** e **Max** (inclusive).
- Geração de número randômico via API do **Random.org**.

---

## 🛠️ Pré-requisitos

- **Node.js** v22 (LTS) + **TypeScript**
- **Docker** e **Docker Compose**
- **PostgreSQL** (subido via Docker Compose)
- Conta no **GitHub** para clonar este repositório

---

## 📂 Estrutura do Projeto


n8n-random-node/
├── custom/
│ └── n8n-nodes-random/
│ ├── src/
│ │ ├── Random.node.ts # Código do conector
│ │ └── random.svg # Ícone do conector
│ ├── dist/ # Saída compilada
│ ├── package.json
│ └── tsconfig.build.json
├── docker-compose.yml # Infra do n8n + Postgres


docker-compose.yml
services:
  n8n:
    environment:
      - DB_POSTGRESDB_PASSWORD=n8n
      - N8N_CUSTOM_EXTENSIONS=/home/node/.n8n/custom
      - N8N_HOST=0.0.0.0
      - N8N_PORT=5678