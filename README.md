# Courses

Aplicação web para busca e descoberta de cursos de programação, com filtro de pesquisa em tempo real e listagem dos cursos mais populares.

## ✨ Funcionalidades

- 🔍 Busca de cursos por nome
- 📚 Listagem dos cursos mais buscados
- 🎯 Seção de destaque com cursos rápidos e biblioteca de projetos
- 💻 Interface responsiva construída com Tailwind CSS

## 🚀 Tecnologias

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 📁 Estrutura do projeto

```
src/
├── components/
│   ├── Filter/        # Campo de busca de cursos
│   ├── Footer/         # Rodapé da aplicação
│   ├── Header/         # Cabeçalho com logo e botão premium
│   ├── layout/          # Componentes reutilizáveis (Button, Input)
│   ├── Popular/         # Listagem dos cursos mais buscados
│   ├── Section/         # Seção de destaque (Guide + FastCourse)
│   └── Types/           # Tipagens compartilhadas
├── App.tsx
└── main.tsx
```

## 🔧 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/rafaeldallaquadev/courses-react-layout.git

# Acesse a pasta do projeto
cd courses-react-layout

# Instale as dependências
npm install

# Rode o projeto em ambiente de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173` (ou na porta indicada pelo terminal).

## 🧠 Como funciona a busca

A busca de cursos funciona em duas etapas:

1. O usuário digita o nome do curso no campo de busca, o que atualiza um estado local de digitação.
2. Ao clicar no ícone de lupa, o valor digitado é promovido para o estado global da aplicação, que filtra a lista de cursos exibida em **Cursos populares**.

Esse comportamento evita que a lista seja refiltrada a cada tecla digitada, atualizando apenas quando o usuário confirma a busca.

## 📌 Próximos passos

- [ ] Buscar cursos via API ao invés de array fixo
- [ ] Adicionar busca ao pressionar Enter
- [ ] Adicionar feedback visual para busca sem resultados
- [ ] Responsividade para telas menores (mobile)
