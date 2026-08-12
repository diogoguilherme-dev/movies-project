🎬 Movies Project
Uma aplicação web moderna e reativa para exploração e navegação em catálogos de filmes, consumindo dados em tempo real da API REST do The Movie Database (TMDB).

📌 Sobre o Projeto
O Movies Project foi desenvolvido para proporcionar uma experiência interativa, rápida e fluida de navegação por catálogos cinematográficos. A aplicação consome metadados atualizados (pôsteres, sinopses, avaliações, gêneros e lançamentos) em tempo real por meio da API do TMDB.

✨ Principais Funcionalidades
🔍 Busca em Tempo Real: Pesquisa rápida de títulos com integração à API.

🎠 Carrosséis Interativos: Carrosséis responsivos e deslizantes impulsionados pelo Swiper.js para exibição de filmes populares e lançamentos.

🗺️ Navegação Multipáginas: Roteamento dinâmico e fluído gerenciado pelo React Router.

🎨 Estilização Escopada: Componentização visual moderna e responsiva utilizando Styled-components.

⚡ Consumo Eficiente de Dados: Requisições assíncronas otimizadas com Axios.

🛠️ Tecnologias e Bibliotecas
React: Biblioteca principal para construção da interface de usuário.

Axios: Cliente HTTP para consumo da API REST do TMDB.

Styled-components: Estilização baseada em CSS-in-JS para componentes modulares e reutilizáveis.

React Router: Gerenciamento de rotas e navegação SPA (Single Page Application).

Swiper: Biblioteca para criação de carrosséis e sliders touch-friendly.

TMDB API: Fonte dos dados cinematográficos.

🔒 Segurança e Autenticação
Seguindo as recomendações oficiais de segurança da documentação do TMDB, a autenticação das requisições deve ser feita preferencialmente via API Read Access Token (v4) enviado no cabeçalho HTTP (Authorization: Bearer <TOKEN>), evitando a exposição direta da API Key pública em URLs e arquivos de controle de versão.

🚀 Como Executar o Projeto
Pré-requisitos
Certifique-se de ter instalado em sua máquina:

Node.js (versão LTS recomendada)

Gerenciador de pacotes (npm ou yarn)

Passo a passo
Clone este repositório:
git clone https://github.com/diogoguilherme-dev/movies-project.git

Acesse o diretório do projeto:
cd movies-project

Instale as dependências:
npm install

Configure as Variáveis de Ambiente:
Crie um arquivo .env na raiz do projeto contendo o seu token de acesso:
REACT_APP_TMDB_READ_TOKEN=seu_bearer_token_aqui

Inicie a aplicação:
npm start

Acesse a aplicação no seu navegador em http://localhost:5173/.

👨‍💻 Autor
Desenvolvido por Diogo Guilherme Rosa Batista.

LinkedIn: https://linkedin.com/in/diogo-batista-dev

GitHub: https://github.com/diogoguilherme-dev
