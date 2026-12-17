export const SCHEMA_VERSION = 1;

export const DATA_FILES = {
  mcp: "data/official-mcp-servers.yml",
  skills: "data/agent-skills.yml",
  chinaVerticals: "data/china-vertical-apps.yml",
  watchlist: "data/watchlist.yml",
};

export const SERVICE_SCOPES = new Set([
  "global",
  "mainland-china",
  "international",
  "mainland-china / international",
  "unknown",
]);

export const OFFICIAL_SERVICE_SCOPES = new Set([
  "global",
  "mainland-china",
  "international",
  "mainland-china / international",
]);

export const EDITION_SCOPES = new Set(["mainland-china", "international"]);

export const EVIDENCE_LEVELS = new Set(["A", "B", "C", "D", "X"]);
export const MAIN_TABLE_EVIDENCE = new Set(["A", "B", "C"]);

export const TIERS = new Set(["core", "ecosystem"]);

export const MCP_CATEGORIES = [
  {
    id: "standard-registry",
    en: "Protocol Standards, Registries & Gateways",
    zh: "协议标准、官方注册表与网关",
  },
  {
    id: "ai-labs-neolabs",
    en: "Frontier AI Labs, Neolabs & AI-for-AI Infrastructure",
    zh: "前沿 AI 实验室、Neolabs 与 AI-for-AI 基础设施",
  },
  {
    id: "platform-gateway",
    en: "Cloud, Model & Enterprise Agent Platforms",
    zh: "云平台、大模型平台与企业级 Agent 平台",
  },
  {
    id: "dev-cloud",
    en: "Developer Tools, IDEs, Cloud & Deployment",
    zh: "开发工具、IDE、云基础设施与部署",
  },
  {
    id: "data-observability",
    en: "Databases, Data Platforms & Observability",
    zh: "数据库、数据平台与可观测性",
  },
  {
    id: "browser-search",
    en: "Browser Automation & AI Web Search Infrastructure",
    zh: "浏览器自动化与 AI 网页搜索基础设施",
  },
  {
    id: "workplace-saas",
    en: "Workplace, Collaboration, CRM & Design",
    zh: "办公协作、项目管理、CRM 与设计",
  },
  {
    id: "creative-3d",
    en: "3D, Game Engines & Creative Production",
    zh: "3D、游戏引擎与专业创作套件",
  },
  {
    id: "commerce-vertical",
    en: "Commerce, Fintech, Mobility, Maps & Vertical Services",
    zh: "商业支付、金融科技、出行地图与垂直服务",
  },
];

export const MCP_CATEGORY_IDS = new Set(MCP_CATEGORIES.map((c) => c.id));

export const SKILL_CATEGORIES = [
  {
    id: "open-standard",
    en: "Open Standards & Distribution Hubs",
    zh: "开放标准与分发枢纽",
  },
  {
    id: "ai-lab-skills",
    en: "Frontier Labs, Neolabs & AI-for-AI Skills",
    zh: "前沿实验室、Neolabs 与 AI-for-AI 技能库",
  },
  {
    id: "agent-host",
    en: "Agent Hosts, IDEs & CLI Platforms (Skills, Plugins & Rules)",
    zh: "Agent 宿主、IDE 与 CLI 平台（Skills / 插件 / 规则）",
  },
  {
    id: "vendor-skills",
    en: "First-Party Service & Platform Skill Libraries",
    zh: "官方第一方服务与平台技能库",
  },
];

export const SKILL_CATEGORY_IDS = new Set(SKILL_CATEGORIES.map((c) => c.id));

export const TRANSPORTS = {
  "streamable-http": { en: "Streamable HTTP", zh: "Streamable HTTP" },
  stdio: { en: "stdio", zh: "stdio" },
  sse: { en: "SSE", zh: "SSE" },
  "rest-api": { en: "REST API", zh: "REST API" },
  unknown: { en: "TBD", zh: "待确认" },
};
export const TRANSPORT_IDS = new Set(Object.keys(TRANSPORTS));

export const AUTH_METHODS = {
  oauth: { en: "OAuth", zh: "OAuth" },
  "api-key": { en: "API Key", zh: "API Key" },
  token: { en: "Token", zh: "Token" },
  "local-session": { en: "Local Session", zh: "本地会话" },
  none: { en: "None", zh: "无需鉴权" },
  unknown: { en: "TBD", zh: "待确认" },
};
export const AUTH_METHOD_IDS = new Set(Object.keys(AUTH_METHODS));

export const CAPABILITIES = {
  "protocol-spec": { en: "Protocol Spec", zh: "协议规范" },
  "remote-server": { en: "Remote Server", zh: "远程 Server" },
  "local-server": { en: "Local Server", zh: "本地 Server" },
  registry: { en: "Registry", zh: "注册表" },
  marketplace: { en: "Marketplace", zh: "市场" },
  gateway: { en: "Gateway", zh: "网关" },
  runtime: { en: "Runtime", zh: "运行时" },
  hosting: { en: "Hosting", zh: "托管" },
  governance: { en: "Governance", zh: "治理" },
  "client-integration": { en: "Client", zh: "客户端集成" },
  "docs-server": { en: "Docs Server", zh: "文档服务" },
  "sdk-toolkit": { en: "SDK / Toolkit", zh: "SDK / 工具集" },
  monitoring: { en: "Monitoring", zh: "监控" },
  benchmark: { en: "Benchmark", zh: "评测基准" },
};
export const CAPABILITY_IDS = new Set(Object.keys(CAPABILITIES));

export const SKILL_FORMATS = {
  "SKILL.md": { en: "`SKILL.md`", zh: "`SKILL.md`" },
  "AGENTS.md": { en: "`AGENTS.md`", zh: "`AGENTS.md`" },
  "CLAUDE.md": { en: "`CLAUDE.md`", zh: "`CLAUDE.md`" },
  "GEMINI.md": { en: "`GEMINI.md`", zh: "`GEMINI.md`" },
  "copilot-instructions": { en: "Copilot instructions", zh: "Copilot 指令文件" },
  "cursor-rules": { en: "`.cursor/rules`", zh: "`.cursor/rules`" },
  "ide-rules": { en: "IDE / Agent rules", zh: "IDE / Agent 规则" },
  "cli-skills": { en: "CLI + Skills", zh: "CLI + Skills" },
  "platform-skills": { en: "Platform skills", zh: "平台技能" },
  "plugins-extensions": { en: "Plugins / Extensions", zh: "插件 / 扩展" },
  "mcp-backed-skills": { en: "MCP-backed skills", zh: "基于 MCP 的技能" },
  "downloadable-package": { en: "Skill package", zh: "技能包下载" },
  "prompt-workflows": { en: "Prompts / Workflows", zh: "提示词 / 工作流" },
  "checks-hooks": { en: "Checks / Hooks", zh: "检查 / Hooks" },
};
export const SKILL_FORMAT_IDS = new Set(Object.keys(SKILL_FORMATS));

export const DISTRIBUTIONS = new Set([
  "git-repo",
  "npx-skills",
  "marketplace",
  "built-in",
  "cli-package",
  "zip-download",
  "open-spec",
]);

export const RISK_TAGS = {
  "read-only": { en: "Read-only", zh: "只读" },
  "write-actions": { en: "Write actions", zh: "写操作" },
  code: { en: "Code", zh: "代码访问" },
  "local-files": { en: "Local files", zh: "本地文件" },
  "cloud-write": { en: "Cloud write", zh: "云资源变更" },
  deployment: { en: "Deployment", zh: "部署发布" },
  database: { en: "Database", zh: "数据库" },
  "enterprise-data": { en: "Enterprise data", zh: "企业数据" },
  "personal-data": { en: "Personal data", zh: "个人数据" },
  payment: { en: "Payment", zh: "支付交易" },
  "financial-data": { en: "Financial data", zh: "财务数据" },
  credentials: { en: "Credentials", zh: "凭据/密钥" },
  "browser-automation": { en: "Browser automation", zh: "浏览器自动化" },
  "third-party-apps": { en: "Third-party apps", zh: "第三方应用" },
  "real-world-actions": { en: "Real-world actions", zh: "现实世界操作" },
  telemetry: { en: "Telemetry", zh: "遥测日志" },
  "cookies-scraping": { en: "Cookies / Scraping risk", zh: "Cookie/爬虫风控" },
};
export const RISK_TAG_IDS = new Set(Object.keys(RISK_TAGS));

export const CHINA_VERTICALS = {
  workplace: { en: "Workplace", zh: "办公协作" },
  docs: { en: "Docs & Office", zh: "文档办公" },
  communication: { en: "Communication / IM", zh: "即时通讯" },
  meetings: { en: "Meetings", zh: "视频会议" },
  payment: { en: "Payments", zh: "支付金融" },
  maps: { en: "Maps & LBS", zh: "地图位置" },
  mobility: { en: "Mobility", zh: "网约出行" },
  logistics: { en: "Logistics", zh: "快递物流" },
  "cloud-storage": { en: "Cloud Storage", zh: "云盘存储" },
  reading: { en: "Reading", zh: "数字阅读" },
  "developer-tools": { en: "Developer Tools", zh: "开发工具" },
  "local-services": { en: "Local Services", zh: "本地生活" },
  travel: { en: "Travel", zh: "酒旅出行" },
  ecommerce: { en: "E-Commerce", zh: "电商平台" },
  "social-content": { en: "Social & Content", zh: "内容社区" },
  video: { en: "Video", zh: "视频平台" },
  "rail-transit": { en: "Rail Transit", zh: "铁路票务" },
};
export const CHINA_VERTICAL_IDS = new Set(Object.keys(CHINA_VERTICALS));

export const OFFICIAL_STATUSES = {
  official: { en: "Official", zh: "官方已支持" },
  "partial-official": { en: "Partial Official", zh: "部分官方" },
  "community-only": { en: "Community Only", zh: "仅第三方" },
  unverified: { en: "Unverified", zh: "待核实" },
  "not-found": { en: "Not Confirmed", zh: "未见官方" },
};
export const OFFICIAL_STATUS_IDS = new Set(Object.keys(OFFICIAL_STATUSES));

export const MCP_TRACKER_STATUSES = {
  "official-server": { en: "Official Server", zh: "官方 Server" },
  "official-plugin": { en: "Official Plugin", zh: "官方插件" },
  "third-party-only": { en: "Third-Party Only", zh: "仅第三方" },
  "not-confirmed": { en: "Not Confirmed", zh: "未确认" },
};
export const MCP_TRACKER_STATUS_IDS = new Set(Object.keys(MCP_TRACKER_STATUSES));

export const SKILL_TRACKER_STATUSES = {
  "official-skill": { en: "Official Skill", zh: "官方 Skill" },
  "third-party-only": { en: "Third-Party Only", zh: "仅第三方" },
  "none-found": { en: "None Found", zh: "暂未发现" },
  unknown: { en: "Unknown", zh: "未知" },
};
export const SKILL_TRACKER_STATUS_IDS = new Set(Object.keys(SKILL_TRACKER_STATUSES));

export const WATCHLIST_TYPES = new Set(["mcp-server", "agent-skills", "both"]);
export const WATCHLIST_STATUSES = new Set(["unverified", "monitoring", "partial"]);

export const ALLOWED_KEYS = {
  mcp: new Set([
    "id",
    "name",
    "organization",
    "service_scope",
    "tier",
    "category",
    "capabilities",
    "transports",
    "auth",
    "official_links",
    "repo",
    "endpoint",
    "editions",
    "evidence_level",
    "risk_tags",
    "last_checked",
    "notes",
  ]),
  skills: new Set([
    "id",
    "name",
    "organization",
    "service_scope",
    "tier",
    "category",
    "skill_format",
    "distribution",
    "official_links",
    "repo",
    "editions",
    "evidence_level",
    "last_checked",
    "notes",
  ]),
  chinaVerticals: new Set([
    "id",
    "name",
    "owner",
    "vertical",
    "service_scope",
    "official_status",
    "mcp_status",
    "skill_status",
    "evidence_level",
    "mcp_ref",
    "skill_ref",
    "official_links",
    "supporting_links",
    "third_party_links",
    "editions",
    "risk_tags",
    "last_checked",
    "notes",
  ]),
  watchlist: new Set([
    "id",
    "name",
    "organization",
    "service_scope",
    "watch_type",
    "status",
    "reason",
    "reference_links",
    "last_checked",
  ]),
};

export const ALLOWED_EDITION_KEYS = new Set(["name", "service_scope", "domains"]);

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export const DOMAIN_PATTERN = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;
export const MAX_NOTES_LENGTH = 280;
