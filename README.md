# n8n Random Node

Um **conector personalizado** para [n8n](https://n8n.io/) que gera números aleatórios usando a API [Random.org](https://www.random.org/).

## 🚀 Funcionalidade

- Nome do node: **Random**
- Operação: **True Random Number Generator**
- Inputs:
  - **Min**: valor mínimo (inteiro, inclusivo)
  - **Max**: valor máximo (inteiro, inclusivo)
- Output: número inteiro aleatório entre `min` e `max`

---

## ⚙️ Requisitos

- [Node.js 22 LTS](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Docker + Docker Compose](https://docs.docker.com/compose/)
- [n8n Self-hosted](https://docs.n8n.io/hosting/)

---

## 📂 Estrutura do projeto

# n8n Random Node

Um **conector personalizado** para [n8n](https://n8n.io/) que gera números aleatórios usando a API [Random.org](https://www.random.org/).

## 🚀 Funcionalidade

- Nome do node: **Random**
- Operação: **True Random Number Generator**
- Inputs:
  - **Min**: valor mínimo (inteiro, inclusivo)
  - **Max**: valor máximo (inteiro, inclusivo)
- Output: número inteiro aleatório entre `min` e `max`

---

## ⚙️ Requisitos

- [Node.js 22 LTS](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Docker + Docker Compose](https://docs.docker.com/compose/)
- [n8n Self-hosted](https://docs.n8n.io/hosting/)

---

## 📂 Estrutura do projeto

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