# 🎬 GUIÃO DE APRESENTAÇÃO — InsideAirbnb Analytics

**Duração total:** ~7 minutos  
**Elementos do grupo:** 3  
**Tempo por pessoa:** ~2:20

---

## 📋 ESTRUTURA GERAL

| Parte | Responsável | Tema | Duração |
|-------|-------------|------|---------|
| **1** | Elemento A | Introdução + Arquitetura + Autenticação | ~2:20 |
| **2** | Elemento B | Funcionalidades Principais (Home, Explorer, Mapas) | ~2:20 |
| **3** | Elemento C | Visualizações + Análises + Conclusão | ~2:20 |

---

## 🎬 PARTE 1 — INTRODUÇÃO, ARQUITETURA E AUTENTICAÇÃO

**Responsável:** Elemento A  
**Duração:** ~2:20

### 📜 GUIÃO COMPLETO

> *[Inicia no VS Code com o projeto aberto]*

#### [0:00-0:25] — Introdução ao Projeto

> "Olá! Nesta apresentação vamos demonstrar o **InsideAirbnb Analytics**, uma plataforma de análise de dados de alojamentos locais desenvolvida com Vue.js 3.
>
> O objetivo é permitir aos utilizadores explorar, visualizar e analisar dados de mais de **51 mil alojamentos** em **4 cidades**: Porto, Lisboa, Amesterdão e Albany."

---

#### [0:25-0:55] — Stack Tecnológico

> *[MOSTRAR: package.json, linhas 10-25]*

> "A nossa stack tecnológica inclui:
> - **Vue.js 3.4** com Options API como framework principal
> - **Pinia** para gestão de estado global
> - **Vue Router** com navigation guards para proteção de rotas
> - **Tailwind CSS** para styling utility-first
> - **Chart.js** para gráficos interativos
> - **Google Maps API** para mapas de densidade
> - **JSON Server** como backend REST API"

---

#### [0:55-1:25] — Arquitetura e Estrutura do Projeto

> *[MOSTRAR: src/router/index.js, linhas 1-30]*

> "A aplicação segue uma arquitetura **Single Page Application** com 12 rotas protegidas.
>
> Vejam aqui o router — temos rotas públicas como Landing, Login e Signup, e rotas protegidas com `meta: { requiresAuth: true }`.
>
> O navigation guard na linha 86 verifica a autenticação antes de cada navegação."

> *[MOSTRAR: src/App.vue, linhas 1-50]*

> "No App.vue, o componente raiz, inicializamos as três stores no hook `setup()` para evitar múltiplas instâncias. No `mounted()`, carregamos os dados persistidos e pré-carregamos informação em background se o utilizador estiver autenticado."

---

#### [1:25-2:00] — Sistema de Autenticação (Pinia Store)

> *[MOSTRAR: src/stores/auth.js, linhas 1-50]*

> "A autenticação é gerida pela **Pinia store** em `auth.js`.
>
> Temos constantes como `SESSION_DURATION` de 24 horas, e o estado inclui `user`, `session` e `profile`.
>
> O getter `isAuthenticated` verifica simultaneamente se existe utilizador e se a sessão não expirou, calculando a diferença de timestamps."

> *[DEMO: Mostrar LandingPage no browser — botões Login/Signup]*

> "A Landing Page é o ponto de entrada, com um design limpo e dois call-to-action claros."

---

#### [2:00-2:20] — Demonstração de Login

> *[DEMO: Fazer login no site]*

> "Ao fazer login, a store persiste os dados em localStorage e redireciona para a Home Page. Notem como a NavBar aparece automaticamente após autenticação — isto é controlado pelo `v-if` no componente NavBar que verifica `isAuthenticated`."

---

### 📁 FICHEIROS A MOSTRAR (Parte 1)

| Ficheiro | Linhas | O que mostrar |
|----------|--------|---------------|
| `package.json` | 10-25 | Dependências principais |
| `src/router/index.js` | 1-30 | Estrutura de rotas |
| `src/router/index.js` | 86-100 | Navigation guard |
| `src/App.vue` | 1-50 | Setup e inicialização |
| `src/stores/auth.js` | 1-50 | Estado e getters |

### 🖥️ DEMONSTRAÇÃO (Parte 1)

- Landing Page (botões)
- Processo de Login
- Transição para Home autenticada

---

## 🎬 PARTE 2 — FUNCIONALIDADES PRINCIPAIS

**Responsável:** Elemento B  
**Duração:** ~2:20

### 📜 GUIÃO COMPLETO

> *[Inicia na Home Page após login]*

#### [0:00-0:35] — Home Page e Dashboard

> *[DEMO: Navegar pela Home Page]*

> "Após autenticação, o utilizador chega à **Home Page** que funciona como dashboard central.
>
> Temos quatro cards de estatísticas globais: total de listagens, preço médio, número de cidades e contagem de anomalias detetadas."

> *[MOSTRAR: src/views/HomePage.vue, linhas 1-50]*

> "No código, utilizamos um **loading state** com spinner enquanto os dados carregam. As estatísticas vêm do `dataStore` que implementa **caching de 30 minutos** para otimizar performance.
>
> Abaixo, temos botões de ação rápida que direcionam para cada funcionalidade."

---

#### [0:35-1:15] — Data Explorer

> *[DEMO: Navegar para Data Explorer, mostrar tabela e filtros]*

> "O **Data Explorer** é a ferramenta principal de exploração de dados.
>
> Temos uma tabela paginada com todos os alojamentos, pesquisa por ID, ordenação e filtros avançados — por cidade, intervalo de preço, mínimo de noites e número de reviews."

> *[MOSTRAR: src/views/DataExplorerPage.vue, linhas 35-80]*

> "No código, vejam o sistema de filtros no template — cada filtro é um `v-model` ligado ao estado reativo. A propriedade `filteredListings` é uma computed property que aplica todos os filtros em cadeia.
>
> Uma funcionalidade interessante é poder **excluir linhas** da exportação, mantendo um array de IDs excluídos com opção de restaurar."

> *[DEMO: Aplicar filtro por cidade, mostrar exportação CSV]*

> "O utilizador pode filtrar, por exemplo, apenas Lisboa, e exportar os dados filtrados em formato **CSV** ou **JSON**."

---

#### [1:15-2:00] — Mapas de Densidade (Heatmap)

> *[DEMO: Navegar para Mapas, mostrar heatmap do Porto]*

> "A página de **Mapas** apresenta um heatmap de densidade de alojamentos por bairro, usando a **Google Maps API**.
>
> As cores indicam a concentração: verde escuro para baixa densidade, até vermelho escuro para densidade extrema — acima de 500 alojamentos."

> *[MOSTRAR: src/views/MapsPage.vue, linhas 85-120]*

> "No código, carregamos os dados com `getAllListingsByCity()` — uma função que criámos para carregar **todos os listings sem limite**, já que o Porto tem mais de 15 mil alojamentos.
>
> Os polígonos GeoJSON são carregados de ficheiros estáticos e coloridos dinamicamente com base na contagem calculada."

> *[DEMO: Trocar cidade para Amesterdão, mostrar legenda]*

> "Ao mudar de cidade, o mapa recentra automaticamente usando coordenadas pré-definidas, e os polígonos são recalculados."

---

#### [2:00-2:20] — Navegação e Componentes Reutilizáveis

> *[MOSTRAR: src/components/NavBar.vue, linhas 60-90]*

> "A navegação é gerida pelo **NavBar** — um componente global que aparece apenas quando autenticado. Implementa um menu colapsável e dropdown de utilizador.
>
> O **CitySelector** é outro componente reutilizado em várias páginas, garantindo consistência na seleção de cidades."

---

### 📁 FICHEIROS A MOSTRAR (Parte 2)

| Ficheiro | Linhas | O que mostrar |
|----------|--------|---------------|
| `src/views/HomePage.vue` | 1-50 | Template com loading e stats |
| `src/views/DataExplorerPage.vue` | 35-80 | Filtros no template |
| `src/views/DataExplorerPage.vue` | 115-145 | Tabela de dados |
| `src/views/MapsPage.vue` | 85-120 | Método loadData |
| `src/components/NavBar.vue` | 60-90 | Links de navegação |

### 🖥️ DEMONSTRAÇÃO (Parte 2)

- Home Page (stats cards)
- Data Explorer (filtros + exportação)
- Mapas (heatmap + troca de cidade)

---

## 🎬 PARTE 3 — VISUALIZAÇÕES, ANÁLISES E CONCLUSÃO

**Responsável:** Elemento C  
**Duração:** ~2:20

### 📜 GUIÃO COMPLETO

> *[Inicia na página de Gráficos]*

#### [0:00-0:45] — Página de Gráficos (Chart.js)

> *[DEMO: Mostrar gráficos — reviews por mês, ocupação, distribuição por tipo]*

> "A página de **Gráficos** apresenta visualizações interativas usando **Chart.js** com a biblioteca **vue-chartjs**.
>
> Temos um carousel com dois slides: o primeiro mostra **reviews por mês** em gráfico de linha e **ocupação média** em barras.
>
> O segundo slide apresenta um **donut chart** de distribuição por tipo de alojamento e um gráfico de barras por bairro."

> *[MOSTRAR: src/views/GraphsPage.vue, linhas 1-50]*

> "No código, importamos os componentes `Line`, `Bar` e `Doughnut` do vue-chartjs. Cada gráfico tem dropdowns para selecionar cidades, permitindo **comparações dinâmicas**.
>
> Os dados são processados a partir dos CSVs através do nosso serviço API."

---

#### [0:45-1:20] — Central de Anomalias

> *[DEMO: Navegar para Anomalias, mostrar os 3 tipos]*

> "A **Central de Alertas** identifica automaticamente anomalias nos dados, categorizadas em três tipos:
> - **Alta Ocupação**: alojamentos com menos de 30 dias disponíveis por ano
> - **Muitas Reviews**: mais de 500 avaliações
> - **Preço Elevado**: mais de 2x o preço médio da cidade"

> *[MOSTRAR: src/views/AnomaliesPage.vue, linhas 40-80]*

> "Cada categoria tem um card com gradiente distintivo. Os itens são clicáveis — ao clicar, abre um **modal de detalhe** com todas as informações do alojamento.
>
> Esta funcionalidade é útil para identificar possíveis irregularidades ou hospedeiros profissionais."

---

#### [1:20-1:50] — Comparação entre Cidades

> *[DEMO: Navegar para Comparação, selecionar Porto e Lisboa]*

> "A página de **Comparação** permite análise lado-a-lado de múltiplas cidades.
>
> O utilizador seleciona pelo menos duas cidades e visualiza uma tabela comparativa com métricas como total de alojamentos, preço médio, mediano e máximo, taxa de ocupação e proporção de alta ocupação."

> *[MOSTRAR: src/views/ComparisonPage.vue, linhas 50-90]*

> "Além da tabela, temos **gráficos de barras horizontais** para preços e contagens, e **círculos de progresso SVG** para taxas de ocupação — tudo calculado dinamicamente com CSS puro."

---

#### [1:50-2:20] — Conclusão e Aspetos Técnicos

> *[DEMO: Voltar à Home, mostrar NavBar colapsável]*

> "Em resumo, o **InsideAirbnb Analytics** demonstra:
> - Arquitetura Vue.js moderna com **Pinia** para state management
> - **Persistência em localStorage** com sistema de cache de 30 minutos
> - Integração com **APIs REST** via JSON Server
> - Visualizações ricas com **Chart.js** e **Google Maps**
> - Interface responsiva com **Tailwind CSS**
>
> Obrigado pela atenção!"

---

### 📁 FICHEIROS A MOSTRAR (Parte 3)

| Ficheiro | Linhas | O que mostrar |
|----------|--------|---------------|
| `src/views/GraphsPage.vue` | 1-50 | Template com gráficos |
| `src/views/GraphsPage.vue` | 180-200 | Import dos componentes Chart |
| `src/views/AnomaliesPage.vue` | 40-80 | Cards de anomalias |
| `src/views/ComparisonPage.vue` | 50-90 | Tabela comparativa |
| `src/stores/data.js` | 1-40 | Sistema de cache |

### 🖥️ DEMONSTRAÇÃO (Parte 3)

- Gráficos (carousel, seleção de cidades)
- Anomalias (3 categorias, modal de detalhe)
- Comparação (Porto vs Lisboa)

---

## 📝 NOTAS DE PRODUÇÃO

### Preparação Antes de Gravar

1. **Criar conta de teste** com dados (favoritos, histórico)
2. **Iniciar JSON Server**: `npm run server` (porta 3001)
3. **Iniciar Vite**: `npm run dev` (porta 5173)
4. **Abrir VS Code** com ficheiros relevantes já abertos em tabs
5. **Fechar notificações** e extensões desnecessárias

### Transições Sugeridas

- **Parte 1 → 2**: "Agora o meu colega vai demonstrar as funcionalidades principais..."
- **Parte 2 → 3**: "Para as visualizações e análises, passo a palavra ao..."

### Timing por Secção

| Parte | Código | Demo | Total |
|-------|--------|------|-------|
| 1 | 1:20 | 1:00 | 2:20 |
| 2 | 1:00 | 1:20 | 2:20 |
| 3 | 1:10 | 1:10 | 2:20 |

---

## 🎯 CHECKLIST FINAL

- [ ] JSON Server a correr (`npm run server`)
- [ ] Dev server Vite a correr (`npm run dev`)
- [ ] Conta de teste pronta
- [ ] Ficheiros de código abertos no VS Code
- [ ] Browser em modo escuro/claro consistente
- [ ] Gravação de ecrã configurada (1080p recomendado)
- [ ] Microfone testado
- [ ] Silenciar notificações do sistema

---

## 📊 RESUMO TÉCNICO (para referência rápida)

### Tecnologias Principais
| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Vue.js | 3.4.0 | Framework frontend |
| Pinia | 3.0.4 | State management |
| Vue Router | 4.2.5 | Navegação SPA |
| Tailwind CSS | 4.1.18 | Styling |
| Chart.js | 4.5.1 | Gráficos |
| JSON Server | 1.0.0-beta.3 | Backend REST |
| Google Maps API | CDN | Mapas |

### Estrutura do Projeto
- **12 Views** (todas com rotas)
- **2 Componentes** reutilizáveis (NavBar, CitySelector)
- **3 Stores Pinia** (auth, ui, data)
- **3 Services** (api, auth, cities)
- **4 Cidades** com ~51.000 listings totais

### Funcionalidades Principais
1. ✅ Autenticação com sessão de 24h
2. ✅ Dashboard com estatísticas globais
3. ✅ Explorador de dados com filtros e exportação
4. ✅ Mapas de densidade (heatmap)
5. ✅ Gráficos interativos (4 tipos)
6. ✅ Deteção de anomalias (3 categorias)
7. ✅ Comparação entre cidades
