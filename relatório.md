# InsideAirbnb Analytics - Proposta de interface (1º fase)

## Unidade Curricular: Interface Pessoa-Máquina (IPM)

**Ano letivo:** 2025/2026

**Grupo:** 

Carlos Miguel Lopes Silva        (A106792)

Francisco Luís Veloso Soares     (A106882)

Nuno Francisco Rocha Soares      (A107366)

Link do trabalho:

https://www.figma.com/design/kivSGa3qxdd511ZWJCK9x3/IPM---InsideAirbnb-Analytics?node-id=0-1&t=dCUWp7COK1cOQ0Ts-1

---

## Introdução:

 O objetivo deste trabalho, na primeira entrega, é conceber e prototipar a interface de um sistema de visualização de dados para a plataforma InsideAirbnb. A aplicação deve permitir que investigadores, gestores públicos e ativistas analisem e interpretem dados sobre listagens (preço, disponibilidade, localização, avaliações) em várias cidades e períodos temporais.
Nesta 1.ª fase, o nosso grupo desenhou a interface (mockups no Figma), composta por páginas de login, perfis de utilizador, e um painel principal (dashboard) com heatmaps, gráficos temporais, gráficos de barras, tabelas de listagens e filtros/etiquetas para segmentação. Incluímos ainda a opção de exportar dados e visualizar detalhes de cada listagem ou perfil.

A interface proposta responde às necessidades dos três perfis definidos:
- José Silva (investigador): Incluímos uma tabela com dados temporais e filtros detalhados (tipo de propriedade, faixa de preço, localização) e a opção de exportação para CSV/JSON, permitindo uma análise temporal mais precisa e a limpeza/exportação de dados para posterior tratamento em Python ou R.
- Maria Santos (vereadora): Criámos heatmaps e cartões de KPI (ex.: ocupação anual, propriedades com mais de X dias ocupados, preços acima do habitual), que funcionam como dashboards executivos e alertas de anomalias. Estes elementos ajudam-na a interpretar padrões e a utilizar a informação em reuniões e relatórios de gestão urbana.
- António Costa (ativista/estudante): Desenvolvemos gráficos apelativos e simples, como gráficos de barras e circulares sobre o tipo e número de alojamentos. Estes elementos facilitam a comunicação e partilha de informação em redes sociais, em linha com o perfil e os objetivos do utilizador.
 

## Análise das guidelines de usabilidade (avaliação heurística):

### 1. “Visibility of system status”

As páginas de login e carregamento apresentam botões com feedback visual (“Sign in”), o que comunica o estado atual ao utilizador. Também incluímos indicadores como “Operação efetuada com sucesso” após a aplicação de filtros. As páginas de estatísticas e gráficos mostram dados atualizados de forma imediata, e o processo de exportação de dados inclui uma animação que indica o progresso da operação.
Ao aplicar os filtros, caso existam anomalias, o utilizador é alertado através de uma mensagem. No exemplo do nosso protótipo, se o preço min(€5) for maior que o máx(€0), o utilizador é alertado.

### 2. “Match between system and the real world”

O sistema utiliza terminologia familiar (“Anfitrião”, “Preço”, “Ocupação Média”, “Avaliação”), o que torna a navegação mais intuitiva. Os mapas, heatmaps e gráficos seguem as convenções comuns das ferramentas de análise de dados, o que facilita a interpretação visual e a correspondência com o mundo real.

### 3. “User control and freedom”

O fluxo de navegação é linear e, em qualquer momento, o utilizador pode reverter ações. Implementámos botões de “Voltar”, “Cancelar”, “Limpar Filtros” e “Logout” (visível ao passar o rato sobre o logótipo), que reforçam o controlo e a liberdade de navegação.

### 4. “Consistency and standards”

Mantivemos uma consistência nas cores, margens e tipografia em todas as páginas. O cabeçalho é fixo e as secções de conteúdo seguem uma estrutura uniforme (um cabeçalho com o conteúdo apresentado e outra parte dedicada ao conteúdo principal). Os ícones e botões são padronizados, e o logótipo do Airbnb reforça a identidade visual do protótipo. A linguagem utilizada é coerente, já que o conteúdo global está em inglês, enquanto que as opções de cada conta estão em português, de acordo com o contexto de utilização.


### 5. “Error prevention”
Os dashboards utilizam menus e dropdowns que restringem as entradas inválidas e que reduzem os erros de interação. Temos menus suspensos e restrições de entrada nos campos de filtros.
Oportunidade de melhoria: acrescentar mensagens de confirmação antes de ações irreversíveis, como o “reset” de filtros ou o “logout”.


### 6. Recognition rather than recall

Os elementos principais (filtros, menus e botões) estão sempre visíveis, o que reduz a necessidade de memória por parte do utilizador. Os nossos gráficos e mapas apresentam a informação de forma clara e direta, sem exigir a recordação de dados de páginas anteriores.


### 7. “Flexibility and efficiency of use”

A interface está adaptada a utilizadores com diferentes níveis de experiência, com uma navegação simples e através de  controlos intuitivos.
Oportunidade de melhoria: permitir que o utilizador guarde configurações personalizadas, como “Meus Filtros” ou  uma opção “Favoritos”, para poder acelerar o acesso a análises frequentemente utilizadas.


### 8. “Aesthetic and minimalist design”

O layout é limpo e organizado, com foco nos dados. As cores suaves (ex.: o rosa claro) melhoram a legibilidade e evitam quaisquer distrações visuais que possam acontecer. A distribuição dos elementos segue uma hierarquia visual clara (cabeçalho com um tamanho de letra maior para uma secção principal de conteúdo logo abaixo), o que confere à interface um aspeto profissional e equilibrado.


### 9. “Help users recognize, diagnose, and recover from errors”

A interface apresenta mensagens de erro claras e objetivas, como ao dar login com as credenciais erradas “Username ou password inválidos”, que ajudam o utilizador a compreender e corrigir o problema.


### 10. “Help and documentation”
A interface é intuitiva e de fácil utilização, mas reconhecemos que a ausência de ajuda contextual pode limitar a autonomia do utilizador.
Oportunidade de melhoria: adicionar ícones de ajuda (“?”) junto dos campos complexos e breves descrições nos dashboards (por exemplo, “O gráfico mostra a variação de preços por bairro”).


Obs:
No nosso projeto, todos os botões “Home” e “Back” levam por “default” para o perfil do José, colocamos apenas para mostrar que temos essa opção e para implementar mais tarde. Poderíamos ter implementado variáveis para remover frames repetidas que servem apenas para distinguir os usuários, resolvendo o problema referido de voltar ao menu certo.
