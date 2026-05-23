# 🔴 Pokédex Interativa

Uma aplicação web interativa desenvolvida com **React** e **Tailwind CSS** que consome a **PokéAPI** para exibir um catálogo completo de Pokémons com busca, filtros e detalhes interativos.

![React](https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite)

## 📋 Descrição

A Pokédex Interativa permite ao usuário explorar, buscar e visualizar informações detalhadas de Pokémons de forma intuitiva e visualmente atraente. A aplicação utiliza design moderno com glassmorphism, animações suaves e cores dinâmicas baseadas no tipo de cada Pokémon.

### ✨ Funcionalidades

- **Listagem paginada** — Exibe Pokémons em grid responsivo com carregamento progressivo
- **Sistema de busca** — Busca por nome (em inglês) ou número do Pokémon
- **Detalhes interativos** — Modal com estatísticas, habilidades, descrição, altura e peso
- **Design responsivo** — Interface adaptada para mobile, tablet e desktop
- **Animações** — Cards com hover effects, loading animado e transições suaves
- **Cores por tipo** — Cada card e modal possui gradientes baseados no tipo do Pokémon

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 19.1 | Biblioteca principal (componentes, hooks) |
| Vite | 6.3 | Build tool e dev server |
| Tailwind CSS | 3.4 | Estilização com classes utilitárias |
| PokéAPI | v2 | API REST pública de dados Pokémon |

## 🚀 Instalação e Execução

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- npm (v9 ou superior)

### Passo a passo

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd pokedex-catalog

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
npm run preview
```

## 🌐 API Utilizada

**PokéAPI** — [https://pokeapi.co/](https://pokeapi.co/)

| Endpoint | Descrição |
|---|---|
| `GET /api/v2/pokemon?limit=20&offset=0` | Lista paginada de Pokémons |
| `GET /api/v2/pokemon/{name\|id}` | Detalhes de um Pokémon específico |
| `GET /api/v2/pokemon-species/{id}` | Dados da espécie (descrição) |

> ⚠️ **Nota:** A PokéAPI é gratuita e **não requer cadastro ou API Key**.

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ItemCard.jsx          # Card individual (recebe props)
│   ├── ItemList.jsx          # Container da lista (renderiza ItemCard)
│   ├── SearchForm.jsx        # Formulário de busca (formulário controlado)
│   ├── ItemDetails.jsx       # Modal de detalhes do Pokémon selecionado
│   └── LoadingSpinner.jsx    # Componente de loading (Pokeball animada)
├── hooks/
│   └── useFetch.js           # Custom hook para requisições HTTP
├── services/
│   └── api.js                # Configuração e funções da API
├── pages/
│   └── Home.jsx              # Página principal (gerencia estado global)
├── App.jsx                   # Componente raiz
├── main.jsx                  # Entry point do React
├── index.css                 # Configuração do Tailwind + estilos custom
└── README.md                 # Documentação do projeto
```

## 🎯 Competências Técnicas Demonstradas

| Competência | Implementação |
|---|---|
| **Componentização** | 5 componentes modulares e reutilizáveis (`ItemCard`, `ItemList`, `SearchForm`, `ItemDetails`, `LoadingSpinner`) |
| **Props e comunicação** | Dados passados via props (pokemon, onSelect), callbacks para comunicação filho→pai (onSearch, onClear, onClose) |
| **useState** | Gerenciamento de busca, seleção, paginação, loading e erros em `Home.jsx` e `SearchForm.jsx` |
| **useEffect** | Requisições HTTP na montagem, busca de descrição em `ItemDetails`, listener de teclado (Escape) |
| **Custom Hook** | `useFetch` — encapsula lógica de fetch com estados de loading/error, cleanup e refetch |
| **Formulário controlado** | `SearchForm` com input controlado por `useState`, `onChange` e `onSubmit` |
| **Tailwind CSS** | Classes utilitárias responsivas (`sm:`, `md:`, `lg:`), gradientes, glassmorphism, animações customizadas |
| **Integração API** | Consumo da PokéAPI com 3 endpoints diferentes, formatação de dados e tratamento de erros |

## 📝 Notas

- A busca funciona com nomes em **inglês** (ex: pikachu, charizard, mewtwo) ou pelo **número** do Pokémon
- O carregamento é progressivo: 20 Pokémons por vez com botão "Carregar mais"
- As cores dos cards e modais se adaptam dinamicamente ao tipo principal do Pokémon
- A aplicação trata estados de loading e erros de forma elegante
