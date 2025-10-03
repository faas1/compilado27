const testDatabase = {
  id: "test-db-" + Date.now(),
  title: "Teste de Views - Database Completo",
  icon: "🧪",
  cover: "",
  description: "Database de teste com todos os tipos de campos e views",
  locked: false,
  favorited: false,
  view: "table",
  fields: [
    {
      id: "field-title",
      name: "Título",
      type: "text",
    },
    {
      id: "field-status",
      name: "Status",
      type: "select",
      options: ["A Fazer", "Em Progresso", "Concluído", "Revisão"]
    },
    {
      id: "field-priority",
      name: "Prioridade",
      type: "select",
      options: ["Alta", "Média", "Baixa"]
    },
    {
      id: "field-tags",
      name: "Tags",
      type: "multi-select",
      options: ["Bug", "Feature", "Documentação", "Teste", "Urgente"]
    },
    {
      id: "field-date",
      name: "Data de Entrega",
      type: "date"
    },
    {
      id: "field-completed",
      name: "Completo",
      type: "checkbox"
    },
    {
      id: "field-number",
      name: "Pontos",
      type: "number"
    },
    {
      id: "field-location",
      name: "Localização",
      type: "location"
    },
    {
      id: "field-url",
      name: "URL",
      type: "url"
    },
    {
      id: "field-email",
      name: "Email",
      type: "email"
    },
    {
      id: "field-phone",
      name: "Telefone",
      type: "phone"
    },
    {
      id: "field-description",
      name: "Descrição",
      type: "text"
    }
  ],
  rows: [
    {
      id: "row-1",
      values: {
        "field-title": "Implementar autenticação de usuários",
        "field-status": "Em Progresso",
        "field-priority": "Alta",
        "field-tags": ["Feature", "Urgente"],
        "field-date": "2025-10-15",
        "field-completed": false,
        "field-number": 8,
        "field-location": "São Paulo, Brasil",
        "field-url": "https://example.com/auth",
        "field-email": "dev@example.com",
        "field-phone": "+55 11 98765-4321",
        "field-description": "Sistema de login e registro de usuários"
      }
    },
    {
      id: "row-2",
      values: {
        "field-title": "Corrigir bug no formulário de contato",
        "field-status": "Concluído",
        "field-priority": "Média",
        "field-tags": ["Bug"],
        "field-date": "2025-10-10",
        "field-completed": true,
        "field-number": 3,
        "field-location": "Rio de Janeiro, Brasil",
        "field-url": "https://example.com/contact",
        "field-email": "support@example.com",
        "field-phone": "+55 21 91234-5678",
        "field-description": "Validação de campos não estava funcionando"
      }
    },
    {
      id: "row-3",
      values: {
        "field-title": "Escrever documentação da API",
        "field-status": "A Fazer",
        "field-priority": "Baixa",
        "field-tags": ["Documentação"],
        "field-date": "2025-10-20",
        "field-completed": false,
        "field-number": 5,
        "field-location": "Belo Horizonte, Brasil",
        "field-url": "https://example.com/docs",
        "field-email": "docs@example.com",
        "field-phone": "+55 31 99876-5432",
        "field-description": "Documentar todos os endpoints da API REST"
      }
    },
    {
      id: "row-4",
      values: {
        "field-title": "Criar testes automatizados",
        "field-status": "Revisão",
        "field-priority": "Alta",
        "field-tags": ["Teste", "Feature"],
        "field-date": "2025-10-12",
        "field-completed": false,
        "field-number": 13,
        "field-location": "Curitiba, Brasil",
        "field-url": "https://example.com/tests",
        "field-email": "qa@example.com",
        "field-phone": "+55 41 98765-1234",
        "field-description": "Testes unitários e de integração"
      }
    },
    {
      id: "row-5",
      values: {
        "field-title": "Otimizar performance do dashboard",
        "field-status": "Em Progresso",
        "field-priority": "Média",
        "field-tags": ["Feature"],
        "field-date": "2025-10-18",
        "field-completed": false,
        "field-number": 8,
        "field-location": "Porto Alegre, Brasil",
        "field-url": "https://example.com/dashboard",
        "field-email": "perf@example.com",
        "field-phone": "+55 51 99999-8888",
        "field-description": "Melhorar tempo de carregamento"
      }
    }
  ],
  views: [
    {
      id: "view-table",
      type: "table",
      name: "Tabela principal",
      filters: [],
      sorts: []
    },
    {
      id: "view-board",
      type: "board",
      name: "Quadro",
      filters: [],
      sorts: []
    },
    {
      id: "view-gallery",
      type: "gallery",
      name: "Galeria",
      filters: [],
      sorts: []
    },
    {
      id: "view-list",
      type: "list",
      name: "Lista",
      filters: [],
      sorts: []
    },
    {
      id: "view-chart",
      type: "chart",
      name: "Gráfico",
      filters: [],
      sorts: []
    },
    {
      id: "view-timeline",
      type: "timeline",
      name: "Cronograma",
      filters: [],
      sorts: []
    },
    {
      id: "view-feed",
      type: "feed",
      name: "Feed",
      filters: [],
      sorts: []
    },
    {
      id: "view-map",
      type: "map",
      name: "Mapa",
      filters: [],
      sorts: []
    },
    {
      id: "view-calendar",
      type: "calendar",
      name: "Calendário",
      filters: [],
      sorts: []
    },
    {
      id: "view-form",
      type: "form",
      name: "Formulário",
      filters: [],
      sorts: []
    },
    {
      id: "view-dashboard",
      type: "dashboard",
      name: "Dashboard",
      filters: [],
      sorts: []
    }
  ],
  currentViewId: "view-table",
  chartType: "bar",
  chartXAxis: "field-status",
  chartYAxis: "field-number",
  formSettings: {
    enabled: true,
    successMessage: "Obrigado pelo envio!",
    allowMultiple: true
  }
};

console.log("Test database structure:");
console.log(JSON.stringify(testDatabase, null, 2));

const storeKey = "notion-store";
const existingData = localStorage.getItem(storeKey);
let storeData = existingData ? JSON.parse(existingData) : { state: { pages: [], databases: [], boards: [] } };

if (!storeData.state) {
  storeData.state = { pages: [], databases: [], boards: [] };
}

storeData.state.databases = storeData.state.databases || [];
storeData.state.databases.push(testDatabase);
storeData.state.currentDatabaseId = testDatabase.id;
storeData.state.currentPageId = null;
storeData.state.currentBoardId = null;

localStorage.setItem(storeKey, JSON.stringify(storeData));

console.log("✅ Test database added to localStorage!");
console.log("Reload the page to see the test database.");
