# InsideAirbnb Analytics

Aplicacao web de analise de dados de alojamento local, desenvolvida no ambito da unidade curricular de IPM.

O projeto permite explorar e comparar dados de multiplas cidades, identificar anomalias, analisar indicadores de mercado e visualizar distribuicoes geograficas com recurso a mapas interativos.

## Resumo do trabalho

Este trabalho foi desenvolvido para transformar datasets extensos de alojamento local em informacao util para analise e tomada de decisao.

Contribuicoes principais:

- Desenvolvimento de uma SPA em Vue 3 com navegacao por modulos de analise.
- Implementacao de autenticacao, registo e persistencia de sessao.
- Criacao de dashboards, graficos e tabelas com filtros e exportacao de dados.
- Visualizacao espacial com Google Maps e leitura de GeoJSON por bairro.
- Deteccao de anomalias (preco, ocupacao e volume de reviews).

## Funcionalidades principais

- Autenticacao e perfil de utilizador
	- Login, signup e gestao de perfil.
	- Protecao de rotas com guardas de autenticacao.

- Exploracao de dados
	- Tabela com pesquisa, ordenacao, filtros e paginacao.
	- Exportacao de resultados em CSV e JSON.

- Dashboard analitico
	- Acesso rapido a modulos de exploracao, mapas, graficos e comparacao.

- Mapas
	- Heatmap/visualizacao de densidade por zonas.
	- Integracao de coordenadas e geometria de bairros (GeoJSON).

- Graficos e comparacao
	- Analise visual de tendencias entre cidades.
	- Comparacao de metricas como preco, ocupacao e reviews.

- Deteccao de anomalias
	- Listagens com comportamentos fora do padrao.
	- Alertas por alta ocupacao, preco elevado e numero de reviews.

## Tecnologias utilizadas

- Vue 3
- Vue Router
- Pinia
- Vite
- Tailwind CSS
- Chart.js e vue-chartjs
- Google Maps JavaScript API
- json-server

## Estrutura do projeto

- Frontend SPA em Vue 3, organizado por:
	- views para paginas de funcionalidade.
	- components reutilizaveis de interface.
	- stores Pinia para estado global.
	- services para acesso a API e transformacao de dados.

- Backend mock com json-server:
	- Simulacao de API REST sobre o ficheiro db.json.

- Dados:
	- Datasets em public/dataset para cidades como Porto, Lisboa, Amsterdam e Albany.

## Como executar localmente

### 1) Instalar dependencias

```bash
npm install
```

### 2) Executar frontend + API local

```bash
npm run dev:all
```

Frontend: http://localhost:5173  
API (json-server): http://localhost:3001

Opcionalmente, pode executar em terminais separados:

```bash
npm run server
npm run dev
```

## Resultados e competencias demonstradas

Este projeto permitiu consolidar competencias em:

- Arquitetura de aplicacoes frontend modulares.
- Gestao de estado e fluxo de autenticacao.
- Tratamento e visualizacao de grandes volumes de dados.
- Integracao de mapas e visualizacao geoespacial.
- Design e implementacao de interfaces orientadas a analise.

## Equipa

- Carlos Miguel Lopes Silva
- Francisco Luis Veloso Soares
- Nuno Francisco Rocha Soares

## Nota

Projeto academico desenvolvido para fins de aprendizagem em Interacao Pessoa-Maquina (IPM).
