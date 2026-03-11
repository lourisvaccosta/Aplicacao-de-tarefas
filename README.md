# 📝 Gerenciador de Tarefas (To-Do List) em React

Este projeto é uma aplicação de gerenciamento de tarefas desenvolvida para consolidar conceitos fundamentais e avançados do ecossistema React. Ele permite ao usuário adicionar, visualizar, editar e excluir tarefas (CRUD completo), garantindo que os dados não sejam perdidos ao recarregar a página.

## ✨ Funcionalidades

* **CRUD Completo:** Criação, leitura, atualização e exclusão de tarefas.
* **Navegação Fluida:** Roteamento entre a página inicial (lista de tarefas) e a página de criação de tarefas sem recarregar o navegador.
* **Persistência de Dados:** As tarefas são salvas automaticamente no `localStorage` do navegador, mantendo os dados entre as sessões.
* **Estado Global:** Compartilhamento de dados entre diferentes páginas sem a necessidade de passar *props* manualmente (Prop Drilling).

## 🚀 Tecnologias e Conceitos Utilizados

* **React:** Biblioteca principal para a construção da interface.
* **React Router DOM (v6):** Gerenciamento de rotas (`<BrowserRouter>`, `<Routes>`, `<Route>`) para navegação no estilo SPA (Single Page Application).
* **Context API:** Criação de um estado global (`TaskContext`) para centralizar a lógica de dados da aplicação.
* **React Hooks:**
    * `useState`: Para gerenciar o estado local dos componentes (ex: textos dos inputs).
    * `useEffect`: Para lidar com efeitos colaterais (sincronizar a lista de tarefas com o `localStorage`).
    * `useContext`: Para acessar os dados e funções do estado global nos componentes.

## 📁 Estrutura do Projeto

O projeto foi organizado de forma modular para separar responsabilidades:

- `/src/context` -> Contém o `TaskContext.js` (Lógica de dados e armazenamento).
- `/src/pages` -> Contém as páginas da aplicação (`Home.js` e `AddTask.js`).
- `/src/App.js` -> Ponto de entrada que configura as rotas e o provedor do contexto.

## 🛠️ Como executar este projeto na sua máquina

1. Clone este repositório:
   ```bash
   git clone [https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git)
