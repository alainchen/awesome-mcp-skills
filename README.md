<!-- GENERATED FILE: Do not edit README.md directly. Update data/*.yml and run `npm run build`. -->

# Awesome Official MCP Servers & Agent Skills

[English](README.md) | [简体中文](README.zh-CN.md) | [Inclusion Criteria](docs/criteria.md) | [JSON Index](dist/index.json) | [llms.txt](llms.txt) | [Changelog](CHANGELOG.md)

> **89** Official MCP Servers & Platforms · **55** Official Agent Skills & Hosts · **25** China Vertical Apps Audited · Last Verified: **2026-12-17**

An **official-first**, evidence-graded index of Model Context Protocol (MCP) servers, platforms, registries, and Agent Skills (`SKILL.md` / `AGENTS.md`) ecosystems across **global**, **mainland China**, and **dual-edition** services.

## Why This Index

- **Official-First Discipline:** Every main-table entry is backed by first-party vendor documentation, repositories, or hosted endpoints with an explicit evidence grade (`A`/`B`/`C`).
- **Dual-Edition Clarity:** Separates service/API editions (`global`, `mainland-china`, `international`, `mainland-china / international`) with verified regional domains rather than conflating company headquarters with API endpoints.
- **Anti-Spoof Verification Matrix:** Tracks major Chinese super-apps and explicitly flags community-only/scraping wrappers (`X`) so developers and agents do not mistake unofficial cookie-based tools for official MCP servers.
- **Machine-Readable By Design:** Structured YAML source data compiles deterministically into bilingual READMEs, [`dist/index.json`](dist/index.json), and [`llms.txt`](llms.txt) for AI agents.

## Contents

- [Evidence Levels & Service Scope](#evidence-levels--service-scope)
- [Official MCP Servers, Platforms & Registries](#official-mcp-servers-platforms--registries)
  - [Protocol Standards, Registries & Directories](#protocol-standards-registries--directories-6)
  - [Cloud, AI & Agent Platforms / Gateways](#cloud-ai--agent-platforms--gateways-22)
  - [Developer Tools, IDEs, Cloud & Deployment](#developer-tools-ides-cloud--deployment-14)
  - [Databases, Data Platforms & Observability](#databases-data-platforms--observability-11)
  - [Workplace, Collaboration, CRM & Design](#workplace-collaboration-crm--design-22)
  - [Browser Automation & Web Infrastructure](#browser-automation--web-infrastructure-4)
  - [Commerce, Payments, Mobility, Maps & Vertical Services](#commerce-payments-mobility-maps--vertical-services-10)
- [Official Agent Skills & Customization](#official-agent-skills--customization)
  - [Open Standards & Distribution Hubs](#open-standards--distribution-hubs-4)
  - [Agent Hosts, IDEs & CLI Platforms (Skills, Plugins & Rules)](#agent-hosts-ides--cli-platforms-skills-plugins--rules-29)
  - [First-Party Service & Platform Skill Libraries](#first-party-service--platform-skill-libraries-22)
- [China Vertical Apps: Official-or-Not Matrix](#china-vertical-apps-official-or-not-matrix)
- [Dual-Edition Domains Reference](#dual-edition-domains-reference)
- [Watchlist](#watchlist)
- [Data, Agent Consumption & Contributing](#data-agent-consumption--contributing)

## Evidence Levels & Service Scope

| Level | Meaning | Main Table? |
| --- | --- | --- |
| **A** | Official docs plus official repo, hosted endpoint, marketplace, or second primary surface | Yes |
| **B** | Single official doc page, official repo, or official endpoint only | Yes (scoped) |
| **C** | Official marketplace/registry listing with verifiable first-party publisher | Case by case |
| **D** | Media or community evidence only | Watchlist / Tracker |
| **X** | Third-party or unconfirmed only; do not treat as official | Anti-Spoof Tracker |

| Service Scope | Meaning |
| --- | --- |
| `global` | Single worldwide service/API surface |
| `mainland-china` | Mainland China service edition or China-only endpoints/docs |
| `international` | Non-mainland / overseas service edition |
| `mainland-china / international` | Distinct domestic and overseas editions; see [Dual-Edition Domains Reference](#dual-edition-domains-reference) |

See [docs/criteria.md](docs/criteria.md) for the full **Core vs. Ecosystem** notability bar, self-submission rules, and controlled risk-tag taxonomy.

## Official MCP Servers, Platforms & Registries

### Protocol Standards, Registries & Directories (6)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Docker MCP Catalog and Toolkit** | Docker | `global` | stdio, Streamable HTTP · Local Session, OAuth | Third-party apps, Local files, Code | A | [Docs](https://docs.docker.com/ai/mcp-catalog-and-toolkit/) · [Repo](https://github.com/docker/mcp-registry) |
| **GitHub MCP Registry** | GitHub | `global` | REST API · OAuth, None | Read-only, Third-party apps, Enterprise data | A | [Registry](https://github.com/mcp) |
| **Model Context Protocol (Spec & MCP Apps)** | Agentic AI Foundation (Linux Foundation) | `global` | Streamable HTTP, stdio · OAuth, None | Read-only | A | [Spec](https://modelcontextprotocol.io/specification) |
| **ModelScope MCP Marketplace** | ModelScope (Alibaba) | `mainland-china / international` | Streamable HTTP, SSE, stdio · API Key, OAuth | Third-party apps | A | [Marketplace](https://modelscope.cn/mcp) · [Repo](https://github.com/modelscope/modelscope-mcp-server) |
| **Official MCP Registry** | Model Context Protocol (AAIF) | `global` | REST API · None | Read-only, Third-party apps | A | [Registry](https://registry.modelcontextprotocol.io/) · [Repo](https://github.com/modelcontextprotocol/registry) |
| Postman Official MCP Server List | Postman | `global` | REST API · None | Read-only, Third-party apps | A | [Directory](https://www.postman.com/getmcp/official-mcp-server-list/overview) |

### Cloud, AI & Agent Platforms / Gateways (22)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Alibaba Cloud Model Studio MCP** | Alibaba Cloud | `mainland-china / international` | Streamable HTTP, SSE · API Key | Cloud write, Enterprise data | A | [Docs](https://help.aliyun.com/zh/model-studio/mcp-introduction) · [Repo](https://github.com/aliyun/alibabacloud-agent-toolkit) |
| **AWS Bedrock AgentCore MCP** | AWS | `global` | Streamable HTTP · OAuth, Token | Cloud write, Enterprise data, Deployment | A | [Docs](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-mcp.html) |
| **Azure AI Foundry MCP** | Microsoft | `global` | Streamable HTTP · OAuth | Cloud write, Enterprise data | A | [Docs](https://learn.microsoft.com/en-us/azure/ai-foundry/mcp/get-started?view=foundry) |
| **Baidu Qianfan / AI Search & Comate MCP** | Baidu | `mainland-china` | Streamable HTTP, SSE · API Key | Cloud write, Code, Enterprise data | A | [Docs](https://cloud.baidu.com/doc/AI_REFERENCE/s/Dm9qfl477) |
| **Claude MCP Connector & Connectors Directory** | Anthropic | `global` | Streamable HTTP, stdio · OAuth, API Key | Third-party apps, Enterprise data, Write actions | A | [Docs](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) |
| **Cloudflare MCP Servers & Governance** | Cloudflare | `global` | Streamable HTTP, SSE · OAuth | Cloud write, Enterprise data, Deployment | A | [Docs](https://developers.cloudflare.com/agents/model-context-protocol/) |
| **Coze MCP Server** | ByteDance / Coze | `mainland-china / international` | stdio, Streamable HTTP, SSE · API Key, Token | Third-party apps, Write actions | A | [Docs](https://www.coze.cn/) · [Repo](https://github.com/coze-dev/coze-mcp-server) |
| **Databricks Managed MCP Servers** | Databricks | `global` | Streamable HTTP · OAuth | Database, Enterprise data, Cloud write | B | [Docs](https://docs.databricks.com/aws/en/generative-ai/mcp/index.html) |
| **DeepSeek Harness MCP Client** | DeepSeek | `global` | stdio, Streamable HTTP · API Key | Code, Local files, Third-party apps | B | [Repo](https://github.com/deepseek-ai/deepseek-harness) |
| **Google ADK / Gemini CLI MCP** | Google | `global` | stdio, Streamable HTTP · OAuth, API Key | Code, Cloud write | A | [Docs](https://google.github.io/adk-docs/tools-custom/mcp-tools/) · [Repo](https://github.com/google-gemini/gemini-cli) |
| **Google Cloud Managed MCP Servers** | Google Cloud | `global` | Streamable HTTP · OAuth, API Key | Cloud write, Database, Enterprise data | A | [Docs](https://docs.cloud.google.com/mcp/overview) · [Repo](https://github.com/google/mcp) |
| **Huawei Cloud AgentArts MCP** | Huawei Cloud | `mainland-china` | TBD · API Key | Cloud write, Enterprise data | B | [Docs](https://www.huaweicloud.com/product/agentarts.html) |
| **iFlytek Spark / Astron MCP Platform** | iFlytek | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | Cloud write, Third-party apps | A | [Marketplace](https://mcp.xfyun.cn/) · [Repo](https://github.com/iflytek/ifly-workflow-mcp-server) |
| **Microsoft 365 / Agent 365 & Graph MCP** | Microsoft | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions, Credentials | A | [Docs](https://learn.microsoft.com/en-us/microsoft-agent-365/tooling-servers-overview) · [Repo](https://github.com/microsoft/EnterpriseMCP) |
| **MiniMax MCP** | MiniMax | `mainland-china / international` | stdio, SSE · API Key | Write actions | A | [Docs](https://platform.minimax.io/docs/guides/mcp-guide) · [Repo](https://github.com/MiniMax-AI/MiniMax-MCP) |
| **Moonshot AI / Kimi Code MCP** | Moonshot AI | `mainland-china / international` | stdio, Streamable HTTP, SSE · API Key | Code, Local files, Third-party apps | A | [Docs](https://www.kimi.com/code/docs) · [Repo](https://github.com/MoonshotAI/kimi-code) |
| **OpenAI Docs MCP** | OpenAI | `global` | Streamable HTTP · None | Read-only | A | [Docs](https://platform.openai.com/docs/mcp/) |
| **Salesforce MCP Solutions** | Salesforce | `global` | Streamable HTTP, stdio · OAuth | Enterprise data, Cloud write, Code | A | [Docs](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&type=5) · [Repo](https://github.com/salesforcecli/mcp) |
| **Tencent Cloud MCP Plaza & CloudBase MCP** | Tencent Cloud | `mainland-china` | Streamable HTTP, stdio · API Key, OAuth | Cloud write, Enterprise data, Code | A | [Docs](https://docs.cloudbase.net/ai/mcp) · [Repo](https://github.com/TencentCloudBase/CloudBase-MCP) |
| **Volcengine MCP Marketplace & Servers** | ByteDance / Volcengine | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | Cloud write, Enterprise data, Database | A | [Marketplace](https://www.volcengine.com/mcp-marketplace) · [Repo](https://github.com/volcengine/mcp-server) |
| **Zhipu BigModel / Z.ai MCP** | Zhipu AI / Z.ai | `mainland-china / international` | Streamable HTTP, SSE · API Key | Code, Write actions | A | [Docs](https://docs.bigmodel.cn/cn/coding-plan/mcp/vision-mcp-server) |
| Dify MCP (Client & Server) | LangGenius / Dify | `global` | Streamable HTTP, SSE · API Key, Token | Third-party apps, Write actions | A | [Docs](https://docs.dify.ai/en/cloud/use-dify/publish/publish-mcp) · [Repo](https://github.com/langgenius/dify) |

### Developer Tools, IDEs, Cloud & Deployment (14)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Azure MCP Server** | Microsoft | `global` | stdio, Streamable HTTP · OAuth | Cloud write, Enterprise data, Deployment | A | [Docs](https://learn.microsoft.com/azure/developer/azure-mcp-server/) · [Repo](https://github.com/microsoft/mcp) |
| **CodeBuddy / WorkBuddy Code MCP** | Tencent Cloud | `mainland-china / international` | stdio, SSE, Streamable HTTP · Local Session | Code, Local files, Third-party apps | A | [Docs](https://cloud.tencent.com/document/product/1749) |
| **Firebase MCP Server** | Google / Firebase | `global` | stdio · OAuth | Cloud write, Database, Code | B | [Docs](https://firebase.google.com/docs/ai-assistance/mcp-server) |
| **GitHub MCP Server** | GitHub | `global` | Streamable HTTP, stdio · OAuth, API Key | Code, Enterprise data, Write actions | A | [Docs](https://docs.github.com/en/copilot/concepts/about-mcp) · [Repo](https://github.com/github/github-mcp-server) |
| **HashiCorp Terraform MCP Server** | HashiCorp (IBM) | `global` | stdio, Streamable HTTP · None, Token | Cloud write, Deployment, Code | A | [Docs](https://developer.hashicorp.com/terraform/mcp-server) · [Repo](https://github.com/hashicorp/terraform-mcp-server) |
| **JetBrains IDE MCP Server** | JetBrains | `global` | Streamable HTTP, stdio, SSE · Local Session | Code, Local files, Write actions | A | [Docs](https://www.jetbrains.com/help/idea/mcp-server.html) |
| **Microsoft Learn MCP Server** | Microsoft | `global` | Streamable HTTP · None | Read-only | A | [Docs](https://learn.microsoft.com/en-us/learn/mcp/overview) · [Repo](https://github.com/MicrosoftDocs/mcp) |
| **Qoder MCP** | Alibaba / Qoder | `mainland-china / international` | stdio, SSE, Streamable HTTP · Local Session | Code, Local files, Third-party apps | A | [Docs](https://docs.qoder.com/cli/mcp-reference) |
| **Qwen Code & Qwen-Agent MCP** | Alibaba / Qwen | `global` | stdio, Streamable HTTP, SSE · API Key, Local Session | Code, Local files, Third-party apps | A | [Docs](https://qwenlm.github.io/qwen-code-docs) · [Repo](https://github.com/QwenLM/qwen-code) |
| **TRAE IDE MCP** | ByteDance / TRAE | `mainland-china / international` | stdio, SSE, Streamable HTTP · Local Session | Code, Local files, Third-party apps | A | [Docs](https://docs.trae.ai/ide/model-context-protocol) |
| **Vercel MCP** | Vercel | `global` | Streamable HTTP · OAuth | Cloud write, Deployment | A | [Docs](https://vercel.com/docs/mcp/vercel-mcp/) |
| Context7 MCP Server | Upstash | `global` | Streamable HTTP, stdio · None, API Key | Read-only | A | [Docs](https://context7.com/) · [Repo](https://github.com/upstash/context7) |
| Netlify MCP Server | Netlify | `global` | Streamable HTTP, stdio · OAuth, API Key | Cloud write, Deployment | A | [Docs](https://docs.netlify.com/welcome/build-with-ai/netlify-mcp-server/) · [Repo](https://github.com/netlify/netlify-mcp) |
| Render MCP Server | Render | `global` | Streamable HTTP, SSE, stdio · OAuth, API Key | Cloud write, Deployment, Database | A | [Docs](https://render.com/docs/mcp-server) · [Repo](https://github.com/render-oss/render-mcp-server) |

### Databases, Data Platforms & Observability (11)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Datadog MCP Server** | Datadog | `global` | Streamable HTTP · OAuth, API Key | Telemetry, Enterprise data | A | [Docs](https://docs.datadoghq.com/bits_ai/mcp_server/) · [Repo](https://github.com/datadog-labs/mcp-server) |
| **Elastic / Elasticsearch MCP Server** | Elastic | `global` | Streamable HTTP, stdio · API Key | Database, Enterprise data, Telemetry | A | [Docs](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools/mcp-tools) · [Repo](https://github.com/elastic/mcp-server-elasticsearch) |
| **Grafana MCP Server** | Grafana Labs | `global` | Streamable HTTP, stdio, SSE · OAuth, Token | Telemetry, Enterprise data | A | [Docs](https://grafana.com/docs/grafana/latest/ai-tools/mcp/) · [Repo](https://github.com/grafana/mcp-grafana) |
| **MongoDB MCP Server** | MongoDB | `global` | stdio · Token, API Key | Database, Enterprise data, Write actions | A | [Docs](https://www.mongodb.com/docs/mcp-server/) |
| **Neon MCP Server** | Neon | `global` | Streamable HTTP, stdio · OAuth, API Key | Database, Enterprise data, Write actions, Cloud write | A | [Docs](https://neon.com/docs/ai/neon-mcp-server) |
| **Redis MCP** | Redis | `global` | stdio · Token | Database, Enterprise data, Write actions | A | [Docs](https://redis.io/docs/latest/integrate/redis-mcp/) |
| **Sentry MCP Server & Monitoring** | Sentry | `global` | Streamable HTTP · OAuth | Telemetry, Enterprise data | A | [Docs](https://docs.sentry.io/product/sentry-mcp/) |
| **Snowflake-Managed MCP Server** | Snowflake | `global` | Streamable HTTP · OAuth, Token | Database, Enterprise data, Write actions | A | [Docs](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp) |
| **Supabase MCP** | Supabase | `global` | Streamable HTTP · OAuth | Database, Enterprise data, Write actions | A | [Docs](https://supabase.com/docs/guides/ai-tools/mcp) · [Repo](https://github.com/supabase-community/supabase-mcp) |
| PostHog MCP Server | PostHog | `global` | Streamable HTTP · OAuth, API Key | Telemetry, Enterprise data, Write actions | A | [Docs](https://posthog.com/docs/model-context-protocol) · [Repo](https://github.com/PostHog/mcp) |
| Prisma MCP Server | Prisma | `global` | Streamable HTTP · OAuth | Database, Cloud write, Write actions | A | [Docs](https://www.prisma.io/docs/ai/tools/mcp-server) |

### Workplace, Collaboration, CRM & Design (22)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Atlassian Rovo MCP** | Atlassian | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions | A | [Docs](https://support.atlassian.com/rovo/docs/atlassian-remote-mcp-server/) |
| **Baidu Netdisk MCP** | Baidu / Baidu Netdisk | `mainland-china` | SSE, stdio · OAuth | Personal data, Write actions | A | [Docs](https://pan.baidu.com/apaastobui/developer#/developer/skill) · [Repo](https://github.com/baidu-netdisk/mcp) |
| **Canva MCP Server** | Canva | `global` | Streamable HTTP, stdio · OAuth | Enterprise data, Write actions | A | [Docs](https://www.canva.dev/docs/mcp/) |
| **DingTalk MCP** | Alibaba / DingTalk | `mainland-china` | Streamable HTTP, SSE, stdio · OAuth, Token | Enterprise data, Write actions | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Repo](https://github.com/open-dingtalk/dingtalk-mcp) |
| **Feishu / Lark OpenAPI MCP** | ByteDance / Lark | `mainland-china / international` | Streamable HTTP, stdio · OAuth, Token | Enterprise data, Write actions | A | [Docs](https://open.feishu.cn/document/mcp_open_tools/end-user-call-remote-mcp-server) · [Repo](https://github.com/larksuite/lark-openapi-mcp) |
| **Figma MCP Server** | Figma | `global` | Streamable HTTP · OAuth, Local Session | Enterprise data, Write actions | A | [Docs](https://developers.figma.com/docs/figma-mcp-server/) |
| **Google Workspace MCP Servers** | Google | `global` | Streamable HTTP · OAuth | Enterprise data, Personal data, Write actions | A | [Docs](https://developers.google.com/workspace/guides/configure-mcp-servers) |
| **HubSpot MCP Server** | HubSpot | `global` | Streamable HTTP, stdio · OAuth | Enterprise data, Personal data, Write actions | A | [Docs](https://developers.hubspot.com/mcp) |
| **Linear MCP** | Linear | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions | B | [Docs](https://linear.app/docs/mcp) |
| **Notion MCP** | Notion | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions | A | [Docs](https://developers.notion.com/docs/mcp) |
| **Slack MCP Server** | Slack | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions | A | [Docs](https://docs.slack.dev/ai/slack-mcp-server) |
| **Tencent Docs MCP** | Tencent | `mainland-china` | Streamable HTTP, SSE · OAuth | Enterprise data, Write actions | A | [Docs](https://docs.qq.com/open/auth/mcp.html) |
| **Tencent Meeting MCP** | Tencent / Tencent Meeting | `mainland-china` | Streamable HTTP, SSE · OAuth, Token | Enterprise data, Personal data, Write actions | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Repo](https://github.com/tencentcloud/tencentmeeting-cli) |
| **WPS 365 Open Platform MCP** | Kingsoft Office / WPS | `mainland-china` | Streamable HTTP, SSE · OAuth | Enterprise data, Write actions | A | [Docs](https://open.wps.cn/) |
| **Zapier MCP** | Zapier | `global` | Streamable HTTP · OAuth, API Key | Third-party apps, Write actions | A | [Docs](https://docs.zapier.com/mcp/home) |
| Asana MCP Server | Asana | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions | A | [Docs](https://developers.asana.com/docs/mcp-server) |
| Box Remote MCP Server | Box | `global` | Streamable HTTP · OAuth | Enterprise data, Write actions | A | [Docs](https://developer.box.com/guides/box-mcp/remote/) |
| Dropbox Remote MCP Server | Dropbox | `global` | Streamable HTTP · OAuth | Enterprise data, Personal data | A | [Docs](https://help.dropbox.com/integrations/connect-dropbox-mcp-server) |
| Intercom MCP Server | Intercom | `global` | Streamable HTTP · OAuth, Token | Enterprise data, Personal data | A | [Docs](https://developers.intercom.com/docs/guides/mcp) |
| Tencent Lexiang MCP | Tencent / Lexiang | `mainland-china` | stdio · API Key | Enterprise data | B | [Repo](https://github.com/tencent-lexiang/lexiang-mcp-server) |
| Tencent RTC / Instant Messaging MCP | Tencent Cloud | `mainland-china / international` | stdio · API Key | Credentials, Code | A | [Docs](https://cloud.tencent.com/document/product/269/126983) · [Repo](https://github.com/Tencent-RTC/mcp) |
| Webflow MCP Server | Webflow | `global` | Streamable HTTP, stdio · OAuth, API Key | Write actions, Deployment | A | [Docs](https://developers.webflow.com/mcp) · [Repo](https://github.com/webflow/mcp-server) |

### Browser Automation & Web Infrastructure (4)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Chrome DevTools MCP** | Google (Chrome DevTools) | `global` | stdio · None | Browser automation, Local files, Code | A | [Docs](https://developer.chrome.com/docs/devtools/agents) · [Repo](https://github.com/ChromeDevTools/chrome-devtools-mcp) |
| **Playwright MCP** | Microsoft / Playwright | `global` | stdio, Streamable HTTP · None | Browser automation, Local files, Code | A | [Docs](https://playwright.dev/docs/getting-started-mcp) · [Repo](https://github.com/microsoft/playwright-mcp) |
| Agent QA MCP Server | Vostride AI | `global` | stdio, Streamable HTTP · Local Session, API Key | Browser automation, Local files, Code, Credentials, Write actions, Third-party apps | A | [Docs](https://vostride.com/docs/agent-qa/mcp) · [Repo](https://github.com/vostride/agent-qa) |
| Browserbase MCP Server | Browserbase | `global` | Streamable HTTP, stdio · API Key | Browser automation, Credentials | A | [Docs](https://docs.browserbase.com/integrations/mcp/introduction) · [Repo](https://github.com/browserbase/mcp-server-browserbase) |

### Commerce, Payments, Mobility, Maps & Vertical Services (10)

| Name | Organization | Scope | Transport & Auth | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- |
| **Alipay / Alipay+ MCP** | Ant Group / Alipay | `mainland-china / international` | stdio · API Key | Payment, Financial data, Write actions | A | [Docs](https://opendocs.alipay.com/open/0h3irn) · [Repo](https://github.com/alipay/global-alipayplus-mcp) |
| **AMap MCP** | AutoNavi / AMap | `mainland-china` | Streamable HTTP, stdio · API Key | Read-only, Personal data | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) |
| **Baidu Maps MCP** | Baidu Maps | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | Read-only, Personal data | A | [Docs](https://lbsyun.baidu.com/faq/api?title=mcpserver/base) · [Repo](https://github.com/baidu-maps/mcp) |
| **DiDi MCP Service** | DiDi | `mainland-china` | Streamable HTTP · API Key | Payment, Personal data, Real-world actions | A | [Docs](https://mcp.didichuxing.com/) |
| **PayPal MCP Server** | PayPal | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | Payment, Financial data, Write actions | A | [Docs](https://developer.paypal.com/ai-tools/mcp-server) · [Repo](https://github.com/paypal/agent-toolkit) |
| **Shopify MCP Servers** | Shopify | `global` | Streamable HTTP, stdio · OAuth, Token | Payment, Personal data, Write actions | A | [Docs](https://shopify.dev/docs/apps/build/ai-toolkit) |
| **Square MCP Server** | Square (Block) | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | Payment, Financial data, Write actions | A | [Docs](https://developer.squareup.com/docs/mcp) · [Repo](https://github.com/square/square-mcp-server) |
| **Stripe MCP** | Stripe | `global` | Streamable HTTP · OAuth, API Key | Payment, Financial data, Write actions | A | [Docs](https://docs.stripe.com/mcp) · [Repo](https://github.com/stripe/ai) |
| **WeChat Pay MCP** | Tencent / WeChat Pay | `mainland-china` | TBD · API Key | Payment, Financial data, Write actions | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) |
| Kuaidi100 MCP | Kuaidi100 API | `mainland-china` | stdio, Streamable HTTP · API Key | Personal data | A | [Docs](https://docs.cloudbase.net/en/ai/mcp/develop/server-templates/cloudrun-mcp-kuaidi100) · [Repo](https://github.com/kuaidi100-api/kuaidi100-MCP) |

## Official Agent Skills & Customization

### Open Standards & Distribution Hubs (4)

| Name | Organization | Scope | Skill Formats | Ev. | Links |
| --- | --- | --- | --- | --- | --- |
| **Agent Skills Open Standard** | Agentic AI Foundation (Linux Foundation) | `global` | `SKILL.md` | A | [Spec](https://agentskills.io/) · [Repo](https://github.com/agentskills/agentskills) |
| **AGENTS.md Open Standard** | Agentic AI Foundation (Linux Foundation) | `global` | `AGENTS.md` | A | [Spec](https://agents.md/) · [Repo](https://github.com/agentsmd/agents.md) |
| **iFlytek Skills & SkillHub** | iFlytek | `mainland-china` | `SKILL.md`, Platform skills | A | [Registry](https://github.com/iflytek/skillhub) · [Repo](https://github.com/iflytek/iFly-Skills) |
| **Vercel Agent Skills & skills.sh** | Vercel Labs | `global` | `SKILL.md` | A | [Directory](https://skills.sh/) · [Repo](https://github.com/vercel-labs/skills) |

### Agent Hosts, IDEs & CLI Platforms (Skills, Plugins & Rules) (29)

| Name | Organization | Scope | Skill Formats | Ev. | Links |
| --- | --- | --- | --- | --- | --- |
| **Anthropic Agent Skills (Claude Platform)** | Anthropic | `global` | `SKILL.md`, Platform skills | A | [Docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) · [Repo](https://github.com/anthropics/skills) |
| **AWS Kiro Skills, Powers & Steering** | AWS | `global` | `SKILL.md`, Plugins / Extensions, IDE / Agent rules, Checks / Hooks | A | [Docs](https://kiro.dev/docs/skills/) |
| **Claude Code Skills & Plugins** | Anthropic | `global` | `SKILL.md`, `CLAUDE.md`, Plugins / Extensions, Checks / Hooks | A | [Docs](https://code.claude.com/docs/en/skills) · [Repo](https://github.com/anthropics/claude-plugins-official) |
| **Cline Skills, Rules & Hooks** | Cline | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent rules, Prompts / Workflows, Checks / Hooks | A | [Docs](https://docs.cline.bot/customization/skills) |
| **CodeBuddy / WorkBuddy Code Skills** | Tencent Cloud | `mainland-china / international` | `SKILL.md` | A | [Docs](https://cloud.tencent.com/document/product/1749) |
| **Coze Skills** | ByteDance / Coze | `mainland-china / international` | Platform skills | A | [Docs](https://www.coze.cn/) |
| **Cursor Agent Skills, Rules & Plugins** | Anysphere / Cursor | `global` | `SKILL.md`, `.cursor/rules`, Plugins / Extensions | A | [Docs](https://cursor.com/docs/context/skills) |
| **DeepSeek Harness Skills** | DeepSeek | `global` | `SKILL.md` | B | [Repo](https://github.com/deepseek-ai/deepseek-harness) |
| **Devin Skills & AGENTS.md** | Cognition | `global` | `SKILL.md`, `AGENTS.md` | A | [Docs](https://docs.devin.ai/product-guides/skills) |
| **Gemini CLI Skills, Extensions & Context** | Google | `global` | `SKILL.md`, `GEMINI.md`, Plugins / Extensions | A | [Docs](https://geminicli.com/docs/cli/skills) · [Repo](https://github.com/google-gemini/gemini-cli) |
| **GitHub Copilot & VS Code Agent Skills** | GitHub / Microsoft | `global` | `SKILL.md`, `AGENTS.md`, Copilot instructions, Prompts / Workflows | A | [Docs](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) · [Repo](https://github.com/github/awesome-copilot) |
| **Google Antigravity Skills & Plugins** | Google | `global` | `SKILL.md`, Plugins / Extensions, IDE / Agent rules, Checks / Hooks | A | [Docs](https://antigravity.google/docs/skills) |
| **Goose Skills & Recipes** | Agentic AI Foundation (orig. Block) | `global` | `SKILL.md`, Prompts / Workflows, MCP-backed skills | A | [Docs](https://goose-docs.ai/docs/guides/context-engineering/using-skills) · [Repo](https://github.com/aaif-goose/goose) |
| **Huawei Cloud AgentArts Skills** | Huawei Cloud | `mainland-china` | `SKILL.md`, Platform skills | B | [Docs](https://www.huaweicloud.com/product/agentarts.html) |
| **JetBrains Junie & AI Assistant Skills** | JetBrains | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent rules | A | [Docs](https://www.jetbrains.com/help/junie/agent-skills.html) |
| **Manus Skills** | Manus | `global` | `SKILL.md`, Platform skills, Skill package | A | [Docs](https://manus.im/docs/features/skills) |
| **Moonshot AI / Kimi Code Skills** | Moonshot AI | `mainland-china / international` | `SKILL.md`, `AGENTS.md` | A | [Docs](https://www.kimi.com/code/docs) · [Repo](https://github.com/MoonshotAI/kimi-code) |
| **OpenAI Codex Skills & Plugins** | OpenAI | `global` | `SKILL.md`, `AGENTS.md`, Plugins / Extensions | A | [Docs](https://developers.openai.com/codex/skills) · [Repo](https://github.com/openai/skills) |
| **OpenCode Skills & Plugins** | Anomaly (OpenCode) | `global` | `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, Plugins / Extensions | A | [Docs](https://opencode.ai/docs/skills) · [Repo](https://github.com/anomalyco/opencode) |
| **OpenHands Agent Skills** | OpenHands | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent rules | A | [Docs](https://docs.openhands.dev/overview/skills) · [Repo](https://github.com/OpenHands/extensions) |
| **Qoder Skills & Plugins** | Alibaba / Qoder | `mainland-china / international` | `SKILL.md`, Plugins / Extensions | A | [Docs](https://docs.qoder.com/extensions/skills) |
| **Qwen Code Skills** | Alibaba / Qwen | `global` | `SKILL.md`, IDE / Agent rules | A | [Docs](https://qwenlm.github.io/qwen-code-docs) · [Repo](https://github.com/QwenLM/qwen-code) |
| **TRAE Skills & Rules** | ByteDance / TRAE | `mainland-china / international` | `SKILL.md`, IDE / Agent rules | A | [Docs](https://docs.trae.ai/ide/skills) |
| **Windsurf Cascade Skills & Rules** | Windsurf | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent rules, Prompts / Workflows | A | [Docs](https://docs.windsurf.com/windsurf/cascade/skills) |
| Continue Rules, Prompts & Checks | Continue | `global` | IDE / Agent rules, Prompts / Workflows, Checks / Hooks | A | [Docs](https://docs.continue.dev/customize/rules) |
| Roo Code Skills & Custom Modes | Roo Code | `global` | `SKILL.md`, IDE / Agent rules, Prompts / Workflows | A | [Docs](https://docs.roocode.com/features/skills) · [Repo](https://github.com/RooVetGit/Roo-Code) |
| Sourcegraph Amp Skills & AGENTS.md | Sourcegraph (Amp) | `global` | `SKILL.md`, `AGENTS.md`, MCP-backed skills | B | [Docs](https://ampcode.com/manual) |
| Warp Agent Skills & Rules | Warp | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent rules | A | [Docs](https://docs.warp.dev/agents/capabilities/skills) · [Repo](https://github.com/warpdotdev/oz-skills) |
| Zed Agent Skills & Instructions | Zed Industries | `global` | `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, IDE / Agent rules | A | [Docs](https://zed.dev/docs/ai/skills) |

### First-Party Service & Platform Skill Libraries (22)

| Name | Organization | Scope | Skill Formats | Ev. | Links |
| --- | --- | --- | --- | --- | --- |
| **AMap Agent Skills** | AutoNavi / AMap | `mainland-china` | `SKILL.md` | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) · [Repo](https://github.com/AMap-Web/amap-skills) |
| **Baidu Netdisk Skills** | Baidu / Baidu Netdisk | `mainland-china` | `SKILL.md` | A | [Docs](https://pan.baidu.com/apaastobui/developer#/developer/skill) · [Repo](https://github.com/baidu-netdisk/bdpan-storage) |
| **Cloudflare Agent Skills** | Cloudflare | `global` | `SKILL.md`, Plugins / Extensions | A | [Docs](https://developers.cloudflare.com/agents/skills/) · [Repo](https://github.com/cloudflare/skills) |
| **DiDi Skills** | DiDi | `mainland-china` | `SKILL.md`, MCP-backed skills | A | [Docs](https://mcp.didichuxing.com/claw) |
| **DingTalk Workspace CLI & Skills** | Alibaba / DingTalk | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Repo](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli) |
| **Feishu / Lark CLI & Agent Skills** | ByteDance / Lark | `mainland-china / international` | `SKILL.md`, CLI + Skills | A | [Docs](https://open.feishu.cn/document/no_class/mcp-archive/feishu-cli-installation-guide.md) · [Repo](https://github.com/larksuite/cli) |
| **Figma Agent Skills** | Figma | `global` | `SKILL.md`, MCP-backed skills | A | [Docs](https://developers.figma.com/docs/figma-mcp-server/create-skills/) · [Repo](https://github.com/figma/mcp-server-guide) |
| **MiniMax Skills** | MiniMax | `mainland-china / international` | `SKILL.md`, CLI + Skills | A | [Docs](https://www.minimax.io/) · [Repo](https://github.com/MiniMax-AI/skills) |
| **ModelScope Skills** | ModelScope (Alibaba) | `mainland-china / international` | `SKILL.md` | A | [Marketplace](https://modelscope.cn/mcp) · [Repo](https://github.com/modelscope/modelscope-skills) |
| **Notion Agent Skills & Plugins** | Notion | `global` | `SKILL.md`, Plugins / Extensions | A | [Docs](https://developers.notion.com/docs/mcp) · [Repo](https://github.com/makenotion/skills) |
| **Salesforce Agentforce Skills** | Salesforce | `global` | Platform skills | A | [Docs](https://developer.salesforce.com/blogs/2026/05/intent-driven-tool-selection-using-abilities-in-agentforce-vibes) |
| **Stripe Agent Skills** | Stripe | `global` | `SKILL.md`, Plugins / Extensions | A | [Docs](https://docs.stripe.com/agents) · [Repo](https://github.com/stripe/ai) |
| **Supabase Agent Skills** | Supabase | `global` | `SKILL.md` | A | [Docs](https://supabase.com/docs/guides/ai-tools/ai-skills) · [Repo](https://github.com/supabase/agent-skills) |
| **Tencent CloudBase Skills** | Tencent Cloud / CloudBase | `mainland-china` | `SKILL.md` | A | [Docs](https://docs.cloudbase.net/ai/skill) · [Repo](https://github.com/TencentCloudBase/cloudbase-skills) |
| **Tencent Meeting AI Skills** | Tencent / Tencent Meeting | `mainland-china` | `SKILL.md`, CLI + Skills, MCP-backed skills | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Repo](https://github.com/tencentcloud/tencentmeeting-cli) |
| **WeChat Mini Program DevTools & AI Mode Skills** | Tencent / WeChat | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools-skills.html) · [Repo](https://github.com/wechat-miniprogram/ai-mode-skills) |
| **WeChat Pay Skills** | Tencent / WeChat Pay | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) · [Repo](https://github.com/wechatpay-apiv3/wechatpay-skills) |
| **WeChat Read Skill** | Tencent / WeChat Read | `mainland-china` | `SKILL.md`, Skill package | A | [Docs](https://weread.qq.com/r/weread-skills) · [Repo](https://github.com/Tencent/WeChatReading) |
| **WeCom CLI & Agent Skills** | Tencent / WeCom | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://github.com/WecomTeam/wecom-cli/blob/main/docs/skills.md) · [Repo](https://github.com/WecomTeam/wecom-cli) |
| **Zhipu / Z.ai GLM Skills** | Zhipu AI / Z.ai | `mainland-china / international` | `SKILL.md` | A | [Docs](https://docs.bigmodel.cn/cn/coding-plan/mcp/vision-mcp-server) · [Repo](https://github.com/zai-org/GLM-skills) |
| Meituan Paotui Skill | Meituan | `mainland-china` | `SKILL.md` | B | [Repo](https://github.com/meituan/MT-Paotui-For-Client) |
| Sentry Agent Skills | Sentry | `global` | `SKILL.md` | B | [Docs](https://docs.sentry.io/platforms/javascript/guides/cloudflare/tracing/instrumentation/ai-agents-module/) |

## China Vertical Apps: Official-or-Not Matrix

### Verified Official & Partial-Official (17)

| App | Vertical | Official Status | MCP Status | Skill Status | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Feishu / Lark** | Workplace | Official | Official Server | Official Skill | Enterprise data, Write actions | A | [Docs](https://open.feishu.cn/document/mcp_open_tools/end-user-call-remote-mcp-server) · [Repo](https://github.com/larksuite/lark-openapi-mcp) |
| **DingTalk** | Workplace | Official | Official Server | Official Skill | Enterprise data, Write actions | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Docs](https://mcp.dingtalk.com/) |
| **WPS Office / WPS 365** | Docs & Office | Official | Official Server | None Found | Enterprise data, Write actions | A | [Docs](https://open.wps.cn/) |
| **Tencent Docs** | Docs & Office | Official | Official Server | Official Skill | Enterprise data, Write actions | A | [Docs](https://docs.qq.com/open/auth/mcp.html) · [Docs](https://developer.cloud.tencent.com/mcp/server/11803) |
| **Tencent Meeting** | Meetings | Official | Official Server | Official Skill | Enterprise data, Personal data, Write actions | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Docs](https://cloud.tencent.com/document/product/1095/) |
| **Tencent RTC / Instant Messaging** | Communication / IM | Official | Official Server | Unknown | Credentials, Code | A | [Docs](https://cloud.tencent.com/document/product/269/126983) · [Docs](https://intl.cloud.tencent.com/document/product/1047/78210) |
| **WeChat Pay** | Payments | Official | Official Plugin | Official Skill | Payment, Financial data, Write actions | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) · [Repo](https://github.com/wechatpay-apiv3/wechatpay-skills) |
| **Alipay / Alipay+** | Payments | Official | Official Server | None Found | Payment, Financial data, Write actions | A | [Docs](https://opendocs.alipay.com/open/0h3irn) · [npm](https://www.npmjs.com/package/@alipay/mcp-server-alipay) |
| **DiDi** | Mobility | Official | Official Server | Official Skill | Payment, Personal data, Real-world actions | A | [Docs](https://mcp.didichuxing.com/) · [Docs](https://mcp.didichuxing.com/claw) |
| **AMap (AutoNavi)** | Maps & LBS | Official | Official Server | Official Skill | Read-only, Personal data | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) · [npm](https://www.npmjs.com/package/@amap/amap-maps-mcp-server) |
| **Baidu Maps** | Maps & LBS | Official | Official Server | None Found | Read-only, Personal data | A | [Docs](https://lbsyun.baidu.com/faq/api?title=mcpserver/base) · [Repo](https://github.com/baidu-maps/mcp) |
| **Baidu Netdisk** | Cloud Storage | Official | Official Server | Official Skill | Personal data, Write actions | A | [Repo](https://github.com/baidu-netdisk/mcp) · [Repo](https://github.com/baidu-netdisk/bdpan-storage) |
| **Kuaidi100** | Logistics | Official | Official Server | None Found | Personal data | A | [Repo](https://github.com/kuaidi100-api/kuaidi100-MCP) · [Docs](https://docs.cloudbase.net/en/ai/mcp/develop/server-templates/cloudrun-mcp-kuaidi100) |
| **Enterprise WeChat / WeCom** | Workplace | Partial Official | Third-Party Only | Official Skill | Enterprise data, Write actions | A | [Repo](https://github.com/WecomTeam/wecom-cli) · [Docs](https://github.com/WecomTeam/wecom-cli/blob/main/docs/skills.md) |
| **WeChat Read** | Reading | Partial Official | Third-Party Only | Official Skill | Personal data, Credentials, Cookies / Scraping risk | A | [Docs](https://weread.qq.com/r/weread-skills) · [Repo](https://github.com/Tencent/WeChatReading) |
| **WeChat Mini Program DevTools** | Developer Tools | Partial Official | Third-Party Only | Official Skill | Code, Local files | A | [Docs](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools-skills.html) · [Repo](https://github.com/wechat-miniprogram/ai-mode-skills) |
| **Meituan** | Local Services | Partial Official | Third-Party Only | Official Skill | Real-world actions, Cookies / Scraping risk | B | [Repo](https://github.com/meituan/MT-Paotui-For-Client) |

### Community-Only / Not Confirmed — Anti-Spoof Watch (8)

> **Warning:** Entries below have **no confirmed official MCP server or official Agent Skill** as of 2026-12-17. Third-party wrappers often rely on browser cookies or unofficial endpoints and carry account/security risks.

| App | Vertical | Official Status | MCP Status | Skill Status | Risk Tags | Ev. | Links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **WeChat Official Accounts** | Social & Content | Community Only | Third-Party Only | None Found | Credentials, Write actions | X | No official link |
| **Xiaohongshu (RED)** | Social & Content | Community Only | Third-Party Only | None Found | Cookies / Scraping risk, Browser automation, Write actions | X | No official link |
| **Douyin** | Video | Community Only | Third-Party Only | Third-Party Only | Cookies / Scraping risk, Browser automation, Write actions | X | No official link |
| **Bilibili** | Video | Community Only | Third-Party Only | None Found | Cookies / Scraping risk, Credentials, Write actions | X | No official link |
| **China Railway 12306** | Rail Transit | Community Only | Third-Party Only | None Found | Cookies / Scraping risk, Personal data | X | No official link |
| **Ctrip / Trip.com** | Travel | Not Confirmed | Not Confirmed | None Found | Cookies / Scraping risk, Personal data | X | No official link |
| **SF Express** | Logistics | Not Confirmed | Not Confirmed | None Found | Personal data | X | [Ref](https://open.sf-express.com/) |
| **JD / Taobao / Tmall / Cainiao** | E-Commerce | Not Confirmed | Not Confirmed | None Found | Cookies / Scraping risk, Payment, Personal data | X | No official link |

## Dual-Edition Domains Reference

<details>
<summary>Show verified Mainland China vs. International domains (13 platforms)</summary>

| Platform / Entry | Mainland China Edition | International Edition |
| --- | --- | --- |
| Alibaba / Qoder | Qoder China (ex-Tongyi Lingma) (`docs.qoder.cn`) | Qoder International (`docs.qoder.com`) |
| Alibaba Cloud | Alibaba Cloud China (`help.aliyun.com`, `dashscope.aliyuncs.com`) | Alibaba Cloud International (`alibabacloud.com`, `ap-southeast-1.maas.aliyuncs.com`) |
| Ant Group / Alipay | Alipay Mainland China (`opendocs.alipay.com`, `open.alipay.com`) | Alipay+ Global (`docs.alipayplus.com`) |
| ByteDance / Coze | Coze China / TRAE Lite (`coze.cn`, `space.coze.cn`, `lite.trae.cn`) | Coze International (`coze.com`) |
| ByteDance / Lark | Feishu (`open.feishu.cn`, `accounts.feishu.cn`) | Lark (`open.larksuite.com`, `accounts.larksuite.com`) |
| ByteDance / TRAE | TRAE China (`trae.cn`, `docs.trae.cn`) | TRAE International (`trae.ai`, `docs.trae.ai`) |
| MiniMax | MiniMax Mainland China (`platform.minimaxi.com`, `api.minimaxi.com`) | MiniMax International (`platform.minimax.io`, `api.minimax.io`) |
| ModelScope (Alibaba) | ModelScope China (`modelscope.cn`) | ModelScope International (`modelscope.ai`) |
| Moonshot AI | Moonshot China (`platform.moonshot.cn`, `api.moonshot.cn`) | Kimi International (`platform.kimi.ai`, `kimi.com`) |
| Tencent Cloud | CodeBuddy / WorkBuddy Code China (`cloud.tencent.com`) | WorkBuddy International (`workbuddy.ai`) |
| Tencent Cloud | Tencent Cloud China (`cloud.tencent.com`) | Tencent Cloud International (`intl.cloud.tencent.com`) |
| Trip.com Group | Ctrip (`ctrip.com`) | Trip.com (`trip.com`) |
| Zhipu AI / Z.ai | Zhipu BigModel China (`docs.bigmodel.cn`, `open.bigmodel.cn`) | Z.ai International (`docs.z.ai`, `api.z.ai`, `zcode.z.ai`) |

</details>

## Watchlist

<details>
<summary>Show unverified & partial monitoring candidates (4 entries)</summary>

| Name | Organization | Scope | Target | Status | Reason | Checked |
| --- | --- | --- | --- | --- | --- | --- |
| DeepSeek Official API MCP Server | DeepSeek | `global` | `mcp-server` | `partial` | DeepSeek officially released `deepseek-ai/deepseek-harness` (MCP client + SKILL.md), but still has no official first-party MCP server exposing the DeepSeek API; all `deepseek-mcp-server` packages remain third-party. | 2026-12-17 |
| Discord Official MCP Server | Discord | `global` | `mcp-server` | `unverified` | Numerous community Discord MCP servers exist, but no first-party official Discord MCP documentation or hosted endpoint has been confirmed. | 2026-12-17 |
| X (Twitter) Official MCP Server | X Corp | `global` | `mcp-server` | `unverified` | Third-party X API MCP wrappers are common; monitoring developer.x.com for an official first-party MCP server. | 2026-12-17 |
| Apple Developer / Xcode Official MCP | Apple | `global` | `both` | `monitoring` | Monitoring Apple Developer documentation for official first-party MCP server or Agent Skills support beyond community Xcode bridges. | 2026-12-17 |

</details>

## Data, Agent Consumption & Contributing

- **Structured Source Data:**
  - [data/official-mcp-servers.yml](data/official-mcp-servers.yml)
  - [data/agent-skills.yml](data/agent-skills.yml)
  - [data/china-vertical-apps.yml](data/china-vertical-apps.yml)
  - [data/watchlist.yml](data/watchlist.yml)
- **Generated Agent Artifacts:**
  - [dist/index.json](dist/index.json) — complete schema v1 JSON index including endpoints, transports, auth, risk tags, and regional editions
  - [llms.txt](llms.txt) — concise LLM-ready index for coding agents and context loaders
- **Contributing:** Read [docs/criteria.md](docs/criteria.md) and [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR. Contributors should edit `data/*.yml` only and run `npm run validate:data`; generated README and index artifacts are refreshed automatically via CI on merge (or locally with `npm run build`). Newly launched niche vendor servers should publish to the [Official MCP Registry](https://registry.modelcontextprotocol.io/) rather than opening promotional PRs here.
