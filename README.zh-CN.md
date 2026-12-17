<!-- 自动生成文件：请勿直接手工编辑 README.zh-CN.md。请修改 data/*.yml 后运行 `npm run build`。 -->

# Awesome 官方 MCP Servers 与 Agent Skills

[English](README.md) | [简体中文](README.zh-CN.md) | [收录标准](docs/criteria.md) | [JSON 索引](dist/index.json) | [llms.txt](llms.txt) | [更新日志](CHANGELOG.md)

> **89** 个官方 MCP 服务与平台 · **55** 个官方 Agent Skills 生态与技能库 · **25** 个中国区垂直应用真假官方核查 · 最近核验：**2026-12-17**

一个坚持 **Official-First（官方优先）** 与证据分级的 MCP Server、MCP 平台、官方注册表及 Agent Skills（`SKILL.md` / `AGENTS.md`）生态索引，系统覆盖**全球服务**、**中国大陆版**与**国内/海外双版本**能力。

## 项目特点

- **官方优先与证据分级**：主表所有条目均有第一方官方文档、官方仓库或官方托管端点背书，并标注证据等级（`A`/`B`/`C`）。
- **国内/海外双版本透明对照**：按服务/API 实际归属标注 `service_scope`，并在 `editions` 中明确区分中国大陆与海外域名及账号体系。
- **中国区垂直应用真假官方核查表**：明确区分“已官方支持”“仅官方 Skill/部分官方”与“仅第三方封装（含 Cookie/风控风险）”，防止开发者与 Agent 误信假官方实现。
- **面向 Agent 的机器可读产物**：结构化 YAML 源数据自动编译为中英双语 README、[`dist/index.json`](dist/index.json) 与 [`llms.txt`](llms.txt)。

## 目录

- [证据等级与服务范围](#证据等级与服务范围)
- [官方 MCP Servers、平台与注册表](#官方-mcp-servers平台与注册表)
  - [协议标准、官方注册表与目录](#协议标准官方注册表与目录-6)
  - [云平台、模型平台与 Agent 网关/市场](#云平台模型平台与-agent-网关市场-22)
  - [开发工具、IDE、云基础设施与部署](#开发工具ide云基础设施与部署-14)
  - [数据库、数据平台与可观测性](#数据库数据平台与可观测性-11)
  - [办公协作、项目管理、CRM 与设计](#办公协作项目管理crm-与设计-22)
  - [浏览器自动化与网页基础设施](#浏览器自动化与网页基础设施-4)
  - [商业支付、出行地图与垂直生活服务](#商业支付出行地图与垂直生活服务-10)
- [官方 Agent Skills 与自定义生态](#官方-agent-skills-与自定义生态)
  - [开放标准与分发枢纽](#开放标准与分发枢纽-4)
  - [Agent 宿主、IDE 与 CLI 平台（Skills / 插件 / 规则）](#agent-宿主ide-与-cli-平台skills--插件--规则-29)
  - [官方第一方服务与平台技能库](#官方第一方服务与平台技能库-22)
- [中国区垂直应用：官方状态核查表](#中国区垂直应用官方状态核查表)
- [国内版 / 海外版域名对照表](#国内版--海外版域名对照表)
- [观察名单（Watchlist）](#观察名单watchlist)
- [结构化数据、Agent 消费与贡献指南](#结构化数据agent-消费与贡献指南)

## 证据等级与服务范围

| 等级 | 含义 | 是否进主表 |
| --- | --- | --- |
| **A** | 官方文档 + 官方仓库 / 官方托管端点 / 官方市场等至少两类一手依据 | 是 |
| **B** | 仅有单一官方文档、单一官方仓库或单一官方端点 | 是（标注范围） |
| **C** | 官方市场或注册表中可验证发布方的条目 | 按情况评估 |
| **D** | 仅有媒体或社区消息 | 观察名单 / 核查表 |
| **X** | 仅第三方实现或未见官方，不视为官方 | 防假官方核查表 |

| 服务范围 | 含义 |
| --- | --- |
| `global` | 单一全球统一服务/API 面 |
| `mainland-china` | 中国大陆版，或仅提供大陆文档/端点 |
| `international` | 非大陆版或海外版 |
| `mainland-china / international` | 同时存在国内版与海外版，详见 [国内版 / 海外版域名对照表](#国内版--海外版域名对照表) |

完整的 **Core / Ecosystem 分层准入门槛**、厂商自荐规范与受控风险标签词表，请参阅 [docs/criteria.md](docs/criteria.md)。

## 官方 MCP Servers、平台与注册表

### 协议标准、官方注册表与目录 (6)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Docker MCP Catalog and Toolkit** | Docker | `global` | stdio, Streamable HTTP · 本地会话, OAuth | 第三方应用, 本地文件, 代码访问 | A | [Docs](https://docs.docker.com/ai/mcp-catalog-and-toolkit/) · [Repo](https://github.com/docker/mcp-registry) |
| **GitHub MCP Registry** | GitHub | `global` | REST API · OAuth, 无需鉴权 | 只读, 第三方应用, 企业数据 | A | [Registry](https://github.com/mcp) |
| **Model Context Protocol (Spec & MCP Apps)** | Agentic AI Foundation (Linux Foundation) | `global` | Streamable HTTP, stdio · OAuth, 无需鉴权 | 只读 | A | [Spec](https://modelcontextprotocol.io/specification) |
| **ModelScope MCP Marketplace** | ModelScope (Alibaba) | `mainland-china / international` | Streamable HTTP, SSE, stdio · API Key, OAuth | 第三方应用 | A | [Marketplace](https://modelscope.cn/mcp) · [Repo](https://github.com/modelscope/modelscope-mcp-server) |
| **Official MCP Registry** | Model Context Protocol (AAIF) | `global` | REST API · 无需鉴权 | 只读, 第三方应用 | A | [Registry](https://registry.modelcontextprotocol.io/) · [Repo](https://github.com/modelcontextprotocol/registry) |
| Postman Official MCP Server List | Postman | `global` | REST API · 无需鉴权 | 只读, 第三方应用 | A | [Directory](https://www.postman.com/getmcp/official-mcp-server-list/overview) |

### 云平台、模型平台与 Agent 网关/市场 (22)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Alibaba Cloud Model Studio MCP** | Alibaba Cloud | `mainland-china / international` | Streamable HTTP, SSE · API Key | 云资源变更, 企业数据 | A | [Docs](https://help.aliyun.com/zh/model-studio/mcp-introduction) · [Repo](https://github.com/aliyun/alibabacloud-agent-toolkit) |
| **AWS Bedrock AgentCore MCP** | AWS | `global` | Streamable HTTP · OAuth, Token | 云资源变更, 企业数据, 部署发布 | A | [Docs](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-mcp.html) |
| **Azure AI Foundry MCP** | Microsoft | `global` | Streamable HTTP · OAuth | 云资源变更, 企业数据 | A | [Docs](https://learn.microsoft.com/en-us/azure/ai-foundry/mcp/get-started?view=foundry) |
| **Baidu Qianfan / AI Search & Comate MCP** | Baidu | `mainland-china` | Streamable HTTP, SSE · API Key | 云资源变更, 代码访问, 企业数据 | A | [Docs](https://cloud.baidu.com/doc/AI_REFERENCE/s/Dm9qfl477) |
| **Claude MCP Connector & Connectors Directory** | Anthropic | `global` | Streamable HTTP, stdio · OAuth, API Key | 第三方应用, 企业数据, 写操作 | A | [Docs](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) |
| **Cloudflare MCP Servers & Governance** | Cloudflare | `global` | Streamable HTTP, SSE · OAuth | 云资源变更, 企业数据, 部署发布 | A | [Docs](https://developers.cloudflare.com/agents/model-context-protocol/) |
| **Coze MCP Server** | ByteDance / Coze | `mainland-china / international` | stdio, Streamable HTTP, SSE · API Key, Token | 第三方应用, 写操作 | A | [Docs](https://www.coze.cn/) · [Repo](https://github.com/coze-dev/coze-mcp-server) |
| **Databricks Managed MCP Servers** | Databricks | `global` | Streamable HTTP · OAuth | 数据库, 企业数据, 云资源变更 | B | [Docs](https://docs.databricks.com/aws/en/generative-ai/mcp/index.html) |
| **DeepSeek Harness MCP Client** | DeepSeek | `global` | stdio, Streamable HTTP · API Key | 代码访问, 本地文件, 第三方应用 | B | [Repo](https://github.com/deepseek-ai/deepseek-harness) |
| **Google ADK / Gemini CLI MCP** | Google | `global` | stdio, Streamable HTTP · OAuth, API Key | 代码访问, 云资源变更 | A | [Docs](https://google.github.io/adk-docs/tools-custom/mcp-tools/) · [Repo](https://github.com/google-gemini/gemini-cli) |
| **Google Cloud Managed MCP Servers** | Google Cloud | `global` | Streamable HTTP · OAuth, API Key | 云资源变更, 数据库, 企业数据 | A | [Docs](https://docs.cloud.google.com/mcp/overview) · [Repo](https://github.com/google/mcp) |
| **Huawei Cloud AgentArts MCP** | Huawei Cloud | `mainland-china` | 待确认 · API Key | 云资源变更, 企业数据 | B | [Docs](https://www.huaweicloud.com/product/agentarts.html) |
| **iFlytek Spark / Astron MCP Platform** | iFlytek | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | 云资源变更, 第三方应用 | A | [Marketplace](https://mcp.xfyun.cn/) · [Repo](https://github.com/iflytek/ifly-workflow-mcp-server) |
| **Microsoft 365 / Agent 365 & Graph MCP** | Microsoft | `global` | Streamable HTTP · OAuth | 企业数据, 写操作, 凭据/密钥 | A | [Docs](https://learn.microsoft.com/en-us/microsoft-agent-365/tooling-servers-overview) · [Repo](https://github.com/microsoft/EnterpriseMCP) |
| **MiniMax MCP** | MiniMax | `mainland-china / international` | stdio, SSE · API Key | 写操作 | A | [Docs](https://platform.minimax.io/docs/guides/mcp-guide) · [Repo](https://github.com/MiniMax-AI/MiniMax-MCP) |
| **Moonshot AI / Kimi Code MCP** | Moonshot AI | `mainland-china / international` | stdio, Streamable HTTP, SSE · API Key | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://www.kimi.com/code/docs) · [Repo](https://github.com/MoonshotAI/kimi-code) |
| **OpenAI Docs MCP** | OpenAI | `global` | Streamable HTTP · 无需鉴权 | 只读 | A | [Docs](https://platform.openai.com/docs/mcp/) |
| **Salesforce MCP Solutions** | Salesforce | `global` | Streamable HTTP, stdio · OAuth | 企业数据, 云资源变更, 代码访问 | A | [Docs](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&type=5) · [Repo](https://github.com/salesforcecli/mcp) |
| **Tencent Cloud MCP Plaza & CloudBase MCP** | Tencent Cloud | `mainland-china` | Streamable HTTP, stdio · API Key, OAuth | 云资源变更, 企业数据, 代码访问 | A | [Docs](https://docs.cloudbase.net/ai/mcp) · [Repo](https://github.com/TencentCloudBase/CloudBase-MCP) |
| **Volcengine MCP Marketplace & Servers** | ByteDance / Volcengine | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | 云资源变更, 企业数据, 数据库 | A | [Marketplace](https://www.volcengine.com/mcp-marketplace) · [Repo](https://github.com/volcengine/mcp-server) |
| **Zhipu BigModel / Z.ai MCP** | Zhipu AI / Z.ai | `mainland-china / international` | Streamable HTTP, SSE · API Key | 代码访问, 写操作 | A | [Docs](https://docs.bigmodel.cn/cn/coding-plan/mcp/vision-mcp-server) |
| Dify MCP (Client & Server) | LangGenius / Dify | `global` | Streamable HTTP, SSE · API Key, Token | 第三方应用, 写操作 | A | [Docs](https://docs.dify.ai/en/cloud/use-dify/publish/publish-mcp) · [Repo](https://github.com/langgenius/dify) |

### 开发工具、IDE、云基础设施与部署 (14)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Azure MCP Server** | Microsoft | `global` | stdio, Streamable HTTP · OAuth | 云资源变更, 企业数据, 部署发布 | A | [Docs](https://learn.microsoft.com/azure/developer/azure-mcp-server/) · [Repo](https://github.com/microsoft/mcp) |
| **CodeBuddy / WorkBuddy Code MCP** | Tencent Cloud | `mainland-china / international` | stdio, SSE, Streamable HTTP · 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://cloud.tencent.com/document/product/1749) |
| **Firebase MCP Server** | Google / Firebase | `global` | stdio · OAuth | 云资源变更, 数据库, 代码访问 | B | [Docs](https://firebase.google.com/docs/ai-assistance/mcp-server) |
| **GitHub MCP Server** | GitHub | `global` | Streamable HTTP, stdio · OAuth, API Key | 代码访问, 企业数据, 写操作 | A | [Docs](https://docs.github.com/en/copilot/concepts/about-mcp) · [Repo](https://github.com/github/github-mcp-server) |
| **HashiCorp Terraform MCP Server** | HashiCorp (IBM) | `global` | stdio, Streamable HTTP · 无需鉴权, Token | 云资源变更, 部署发布, 代码访问 | A | [Docs](https://developer.hashicorp.com/terraform/mcp-server) · [Repo](https://github.com/hashicorp/terraform-mcp-server) |
| **JetBrains IDE MCP Server** | JetBrains | `global` | Streamable HTTP, stdio, SSE · 本地会话 | 代码访问, 本地文件, 写操作 | A | [Docs](https://www.jetbrains.com/help/idea/mcp-server.html) |
| **Microsoft Learn MCP Server** | Microsoft | `global` | Streamable HTTP · 无需鉴权 | 只读 | A | [Docs](https://learn.microsoft.com/en-us/learn/mcp/overview) · [Repo](https://github.com/MicrosoftDocs/mcp) |
| **Qoder MCP** | Alibaba / Qoder | `mainland-china / international` | stdio, SSE, Streamable HTTP · 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.qoder.com/cli/mcp-reference) |
| **Qwen Code & Qwen-Agent MCP** | Alibaba / Qwen | `global` | stdio, Streamable HTTP, SSE · API Key, 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://qwenlm.github.io/qwen-code-docs) · [Repo](https://github.com/QwenLM/qwen-code) |
| **TRAE IDE MCP** | ByteDance / TRAE | `mainland-china / international` | stdio, SSE, Streamable HTTP · 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.trae.ai/ide/model-context-protocol) |
| **Vercel MCP** | Vercel | `global` | Streamable HTTP · OAuth | 云资源变更, 部署发布 | A | [Docs](https://vercel.com/docs/mcp/vercel-mcp/) |
| Context7 MCP Server | Upstash | `global` | Streamable HTTP, stdio · 无需鉴权, API Key | 只读 | A | [Docs](https://context7.com/) · [Repo](https://github.com/upstash/context7) |
| Netlify MCP Server | Netlify | `global` | Streamable HTTP, stdio · OAuth, API Key | 云资源变更, 部署发布 | A | [Docs](https://docs.netlify.com/welcome/build-with-ai/netlify-mcp-server/) · [Repo](https://github.com/netlify/netlify-mcp) |
| Render MCP Server | Render | `global` | Streamable HTTP, SSE, stdio · OAuth, API Key | 云资源变更, 部署发布, 数据库 | A | [Docs](https://render.com/docs/mcp-server) · [Repo](https://github.com/render-oss/render-mcp-server) |

### 数据库、数据平台与可观测性 (11)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Datadog MCP Server** | Datadog | `global` | Streamable HTTP · OAuth, API Key | 遥测日志, 企业数据 | A | [Docs](https://docs.datadoghq.com/bits_ai/mcp_server/) · [Repo](https://github.com/datadog-labs/mcp-server) |
| **Elastic / Elasticsearch MCP Server** | Elastic | `global` | Streamable HTTP, stdio · API Key | 数据库, 企业数据, 遥测日志 | A | [Docs](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools/mcp-tools) · [Repo](https://github.com/elastic/mcp-server-elasticsearch) |
| **Grafana MCP Server** | Grafana Labs | `global` | Streamable HTTP, stdio, SSE · OAuth, Token | 遥测日志, 企业数据 | A | [Docs](https://grafana.com/docs/grafana/latest/ai-tools/mcp/) · [Repo](https://github.com/grafana/mcp-grafana) |
| **MongoDB MCP Server** | MongoDB | `global` | stdio · Token, API Key | 数据库, 企业数据, 写操作 | A | [Docs](https://www.mongodb.com/docs/mcp-server/) |
| **Neon MCP Server** | Neon | `global` | Streamable HTTP, stdio · OAuth, API Key | 数据库, 企业数据, 写操作, 云资源变更 | A | [Docs](https://neon.com/docs/ai/neon-mcp-server) |
| **Redis MCP** | Redis | `global` | stdio · Token | 数据库, 企业数据, 写操作 | A | [Docs](https://redis.io/docs/latest/integrate/redis-mcp/) |
| **Sentry MCP Server & Monitoring** | Sentry | `global` | Streamable HTTP · OAuth | 遥测日志, 企业数据 | A | [Docs](https://docs.sentry.io/product/sentry-mcp/) |
| **Snowflake-Managed MCP Server** | Snowflake | `global` | Streamable HTTP · OAuth, Token | 数据库, 企业数据, 写操作 | A | [Docs](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp) |
| **Supabase MCP** | Supabase | `global` | Streamable HTTP · OAuth | 数据库, 企业数据, 写操作 | A | [Docs](https://supabase.com/docs/guides/ai-tools/mcp) · [Repo](https://github.com/supabase-community/supabase-mcp) |
| PostHog MCP Server | PostHog | `global` | Streamable HTTP · OAuth, API Key | 遥测日志, 企业数据, 写操作 | A | [Docs](https://posthog.com/docs/model-context-protocol) · [Repo](https://github.com/PostHog/mcp) |
| Prisma MCP Server | Prisma | `global` | Streamable HTTP · OAuth | 数据库, 云资源变更, 写操作 | A | [Docs](https://www.prisma.io/docs/ai/tools/mcp-server) |

### 办公协作、项目管理、CRM 与设计 (22)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Atlassian Rovo MCP** | Atlassian | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://support.atlassian.com/rovo/docs/atlassian-remote-mcp-server/) |
| **Baidu Netdisk MCP** | Baidu / Baidu Netdisk | `mainland-china` | SSE, stdio · OAuth | 个人数据, 写操作 | A | [Docs](https://pan.baidu.com/apaastobui/developer#/developer/skill) · [Repo](https://github.com/baidu-netdisk/mcp) |
| **Canva MCP Server** | Canva | `global` | Streamable HTTP, stdio · OAuth | 企业数据, 写操作 | A | [Docs](https://www.canva.dev/docs/mcp/) |
| **DingTalk MCP** | Alibaba / DingTalk | `mainland-china` | Streamable HTTP, SSE, stdio · OAuth, Token | 企业数据, 写操作 | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Repo](https://github.com/open-dingtalk/dingtalk-mcp) |
| **Feishu / Lark OpenAPI MCP** | ByteDance / Lark | `mainland-china / international` | Streamable HTTP, stdio · OAuth, Token | 企业数据, 写操作 | A | [Docs](https://open.feishu.cn/document/mcp_open_tools/end-user-call-remote-mcp-server) · [Repo](https://github.com/larksuite/lark-openapi-mcp) |
| **Figma MCP Server** | Figma | `global` | Streamable HTTP · OAuth, 本地会话 | 企业数据, 写操作 | A | [Docs](https://developers.figma.com/docs/figma-mcp-server/) |
| **Google Workspace MCP Servers** | Google | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据, 写操作 | A | [Docs](https://developers.google.com/workspace/guides/configure-mcp-servers) |
| **HubSpot MCP Server** | HubSpot | `global` | Streamable HTTP, stdio · OAuth | 企业数据, 个人数据, 写操作 | A | [Docs](https://developers.hubspot.com/mcp) |
| **Linear MCP** | Linear | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | B | [Docs](https://linear.app/docs/mcp) |
| **Notion MCP** | Notion | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developers.notion.com/docs/mcp) |
| **Slack MCP Server** | Slack | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://docs.slack.dev/ai/slack-mcp-server) |
| **Tencent Docs MCP** | Tencent | `mainland-china` | Streamable HTTP, SSE · OAuth | 企业数据, 写操作 | A | [Docs](https://docs.qq.com/open/auth/mcp.html) |
| **Tencent Meeting MCP** | Tencent / Tencent Meeting | `mainland-china` | Streamable HTTP, SSE · OAuth, Token | 企业数据, 个人数据, 写操作 | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Repo](https://github.com/tencentcloud/tencentmeeting-cli) |
| **WPS 365 Open Platform MCP** | Kingsoft Office / WPS | `mainland-china` | Streamable HTTP, SSE · OAuth | 企业数据, 写操作 | A | [Docs](https://open.wps.cn/) |
| **Zapier MCP** | Zapier | `global` | Streamable HTTP · OAuth, API Key | 第三方应用, 写操作 | A | [Docs](https://docs.zapier.com/mcp/home) |
| Asana MCP Server | Asana | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developers.asana.com/docs/mcp-server) |
| Box Remote MCP Server | Box | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developer.box.com/guides/box-mcp/remote/) |
| Dropbox Remote MCP Server | Dropbox | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据 | A | [Docs](https://help.dropbox.com/integrations/connect-dropbox-mcp-server) |
| Intercom MCP Server | Intercom | `global` | Streamable HTTP · OAuth, Token | 企业数据, 个人数据 | A | [Docs](https://developers.intercom.com/docs/guides/mcp) |
| Tencent Lexiang MCP | Tencent / Lexiang | `mainland-china` | stdio · API Key | 企业数据 | B | [Repo](https://github.com/tencent-lexiang/lexiang-mcp-server) |
| Tencent RTC / Instant Messaging MCP | Tencent Cloud | `mainland-china / international` | stdio · API Key | 凭据/密钥, 代码访问 | A | [Docs](https://cloud.tencent.com/document/product/269/126983) · [Repo](https://github.com/Tencent-RTC/mcp) |
| Webflow MCP Server | Webflow | `global` | Streamable HTTP, stdio · OAuth, API Key | 写操作, 部署发布 | A | [Docs](https://developers.webflow.com/mcp) · [Repo](https://github.com/webflow/mcp-server) |

### 浏览器自动化与网页基础设施 (4)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Chrome DevTools MCP** | Google (Chrome DevTools) | `global` | stdio · 无需鉴权 | 浏览器自动化, 本地文件, 代码访问 | A | [Docs](https://developer.chrome.com/docs/devtools/agents) · [Repo](https://github.com/ChromeDevTools/chrome-devtools-mcp) |
| **Playwright MCP** | Microsoft / Playwright | `global` | stdio, Streamable HTTP · 无需鉴权 | 浏览器自动化, 本地文件, 代码访问 | A | [Docs](https://playwright.dev/docs/getting-started-mcp) · [Repo](https://github.com/microsoft/playwright-mcp) |
| Agent QA MCP Server | Vostride AI | `global` | stdio, Streamable HTTP · 本地会话, API Key | 浏览器自动化, 本地文件, 代码访问, 凭据/密钥, 写操作, 第三方应用 | A | [Docs](https://vostride.com/docs/agent-qa/mcp) · [Repo](https://github.com/vostride/agent-qa) |
| Browserbase MCP Server | Browserbase | `global` | Streamable HTTP, stdio · API Key | 浏览器自动化, 凭据/密钥 | A | [Docs](https://docs.browserbase.com/integrations/mcp/introduction) · [Repo](https://github.com/browserbase/mcp-server-browserbase) |

### 商业支付、出行地图与垂直生活服务 (10)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Alipay / Alipay+ MCP** | Ant Group / Alipay | `mainland-china / international` | stdio · API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://opendocs.alipay.com/open/0h3irn) · [Repo](https://github.com/alipay/global-alipayplus-mcp) |
| **AMap MCP** | AutoNavi / AMap | `mainland-china` | Streamable HTTP, stdio · API Key | 只读, 个人数据 | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) |
| **Baidu Maps MCP** | Baidu Maps | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | 只读, 个人数据 | A | [Docs](https://lbsyun.baidu.com/faq/api?title=mcpserver/base) · [Repo](https://github.com/baidu-maps/mcp) |
| **DiDi MCP Service** | DiDi | `mainland-china` | Streamable HTTP · API Key | 支付交易, 个人数据, 现实世界操作 | A | [Docs](https://mcp.didichuxing.com/) |
| **PayPal MCP Server** | PayPal | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | 支付交易, 财务数据, 写操作 | A | [Docs](https://developer.paypal.com/ai-tools/mcp-server) · [Repo](https://github.com/paypal/agent-toolkit) |
| **Shopify MCP Servers** | Shopify | `global` | Streamable HTTP, stdio · OAuth, Token | 支付交易, 个人数据, 写操作 | A | [Docs](https://shopify.dev/docs/apps/build/ai-toolkit) |
| **Square MCP Server** | Square (Block) | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | 支付交易, 财务数据, 写操作 | A | [Docs](https://developer.squareup.com/docs/mcp) · [Repo](https://github.com/square/square-mcp-server) |
| **Stripe MCP** | Stripe | `global` | Streamable HTTP · OAuth, API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://docs.stripe.com/mcp) · [Repo](https://github.com/stripe/ai) |
| **WeChat Pay MCP** | Tencent / WeChat Pay | `mainland-china` | 待确认 · API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) |
| Kuaidi100 MCP | Kuaidi100 API | `mainland-china` | stdio, Streamable HTTP · API Key | 个人数据 | A | [Docs](https://docs.cloudbase.net/en/ai/mcp/develop/server-templates/cloudrun-mcp-kuaidi100) · [Repo](https://github.com/kuaidi100-api/kuaidi100-MCP) |

## 官方 Agent Skills 与自定义生态

### 开放标准与分发枢纽 (4)

| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **Agent Skills Open Standard** | Agentic AI Foundation (Linux Foundation) | `global` | `SKILL.md` | A | [Spec](https://agentskills.io/) · [Repo](https://github.com/agentskills/agentskills) |
| **AGENTS.md Open Standard** | Agentic AI Foundation (Linux Foundation) | `global` | `AGENTS.md` | A | [Spec](https://agents.md/) · [Repo](https://github.com/agentsmd/agents.md) |
| **iFlytek Skills & SkillHub** | iFlytek | `mainland-china` | `SKILL.md`, 平台技能 | A | [Registry](https://github.com/iflytek/skillhub) · [Repo](https://github.com/iflytek/iFly-Skills) |
| **Vercel Agent Skills & skills.sh** | Vercel Labs | `global` | `SKILL.md` | A | [Directory](https://skills.sh/) · [Repo](https://github.com/vercel-labs/skills) |

### Agent 宿主、IDE 与 CLI 平台（Skills / 插件 / 规则） (29)

| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **Anthropic Agent Skills (Claude Platform)** | Anthropic | `global` | `SKILL.md`, 平台技能 | A | [Docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) · [Repo](https://github.com/anthropics/skills) |
| **AWS Kiro Skills, Powers & Steering** | AWS | `global` | `SKILL.md`, 插件 / 扩展, IDE / Agent 规则, 检查 / Hooks | A | [Docs](https://kiro.dev/docs/skills/) |
| **Claude Code Skills & Plugins** | Anthropic | `global` | `SKILL.md`, `CLAUDE.md`, 插件 / 扩展, 检查 / Hooks | A | [Docs](https://code.claude.com/docs/en/skills) · [Repo](https://github.com/anthropics/claude-plugins-official) |
| **Cline Skills, Rules & Hooks** | Cline | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则, 提示词 / 工作流, 检查 / Hooks | A | [Docs](https://docs.cline.bot/customization/skills) |
| **CodeBuddy / WorkBuddy Code Skills** | Tencent Cloud | `mainland-china / international` | `SKILL.md` | A | [Docs](https://cloud.tencent.com/document/product/1749) |
| **Coze Skills** | ByteDance / Coze | `mainland-china / international` | 平台技能 | A | [Docs](https://www.coze.cn/) |
| **Cursor Agent Skills, Rules & Plugins** | Anysphere / Cursor | `global` | `SKILL.md`, `.cursor/rules`, 插件 / 扩展 | A | [Docs](https://cursor.com/docs/context/skills) |
| **DeepSeek Harness Skills** | DeepSeek | `global` | `SKILL.md` | B | [Repo](https://github.com/deepseek-ai/deepseek-harness) |
| **Devin Skills & AGENTS.md** | Cognition | `global` | `SKILL.md`, `AGENTS.md` | A | [Docs](https://docs.devin.ai/product-guides/skills) |
| **Gemini CLI Skills, Extensions & Context** | Google | `global` | `SKILL.md`, `GEMINI.md`, 插件 / 扩展 | A | [Docs](https://geminicli.com/docs/cli/skills) · [Repo](https://github.com/google-gemini/gemini-cli) |
| **GitHub Copilot & VS Code Agent Skills** | GitHub / Microsoft | `global` | `SKILL.md`, `AGENTS.md`, Copilot 指令文件, 提示词 / 工作流 | A | [Docs](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) · [Repo](https://github.com/github/awesome-copilot) |
| **Google Antigravity Skills & Plugins** | Google | `global` | `SKILL.md`, 插件 / 扩展, IDE / Agent 规则, 检查 / Hooks | A | [Docs](https://antigravity.google/docs/skills) |
| **Goose Skills & Recipes** | Agentic AI Foundation (orig. Block) | `global` | `SKILL.md`, 提示词 / 工作流, 基于 MCP 的技能 | A | [Docs](https://goose-docs.ai/docs/guides/context-engineering/using-skills) · [Repo](https://github.com/aaif-goose/goose) |
| **Huawei Cloud AgentArts Skills** | Huawei Cloud | `mainland-china` | `SKILL.md`, 平台技能 | B | [Docs](https://www.huaweicloud.com/product/agentarts.html) |
| **JetBrains Junie & AI Assistant Skills** | JetBrains | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则 | A | [Docs](https://www.jetbrains.com/help/junie/agent-skills.html) |
| **Manus Skills** | Manus | `global` | `SKILL.md`, 平台技能, 技能包下载 | A | [Docs](https://manus.im/docs/features/skills) |
| **Moonshot AI / Kimi Code Skills** | Moonshot AI | `mainland-china / international` | `SKILL.md`, `AGENTS.md` | A | [Docs](https://www.kimi.com/code/docs) · [Repo](https://github.com/MoonshotAI/kimi-code) |
| **OpenAI Codex Skills & Plugins** | OpenAI | `global` | `SKILL.md`, `AGENTS.md`, 插件 / 扩展 | A | [Docs](https://developers.openai.com/codex/skills) · [Repo](https://github.com/openai/skills) |
| **OpenCode Skills & Plugins** | Anomaly (OpenCode) | `global` | `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, 插件 / 扩展 | A | [Docs](https://opencode.ai/docs/skills) · [Repo](https://github.com/anomalyco/opencode) |
| **OpenHands Agent Skills** | OpenHands | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则 | A | [Docs](https://docs.openhands.dev/overview/skills) · [Repo](https://github.com/OpenHands/extensions) |
| **Qoder Skills & Plugins** | Alibaba / Qoder | `mainland-china / international` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.qoder.com/extensions/skills) |
| **Qwen Code Skills** | Alibaba / Qwen | `global` | `SKILL.md`, IDE / Agent 规则 | A | [Docs](https://qwenlm.github.io/qwen-code-docs) · [Repo](https://github.com/QwenLM/qwen-code) |
| **TRAE Skills & Rules** | ByteDance / TRAE | `mainland-china / international` | `SKILL.md`, IDE / Agent 规则 | A | [Docs](https://docs.trae.ai/ide/skills) |
| **Windsurf Cascade Skills & Rules** | Windsurf | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则, 提示词 / 工作流 | A | [Docs](https://docs.windsurf.com/windsurf/cascade/skills) |
| Continue Rules, Prompts & Checks | Continue | `global` | IDE / Agent 规则, 提示词 / 工作流, 检查 / Hooks | A | [Docs](https://docs.continue.dev/customize/rules) |
| Roo Code Skills & Custom Modes | Roo Code | `global` | `SKILL.md`, IDE / Agent 规则, 提示词 / 工作流 | A | [Docs](https://docs.roocode.com/features/skills) · [Repo](https://github.com/RooVetGit/Roo-Code) |
| Sourcegraph Amp Skills & AGENTS.md | Sourcegraph (Amp) | `global` | `SKILL.md`, `AGENTS.md`, 基于 MCP 的技能 | B | [Docs](https://ampcode.com/manual) |
| Warp Agent Skills & Rules | Warp | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则 | A | [Docs](https://docs.warp.dev/agents/capabilities/skills) · [Repo](https://github.com/warpdotdev/oz-skills) |
| Zed Agent Skills & Instructions | Zed Industries | `global` | `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, IDE / Agent 规则 | A | [Docs](https://zed.dev/docs/ai/skills) |

### 官方第一方服务与平台技能库 (22)

| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **AMap Agent Skills** | AutoNavi / AMap | `mainland-china` | `SKILL.md` | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) · [Repo](https://github.com/AMap-Web/amap-skills) |
| **Baidu Netdisk Skills** | Baidu / Baidu Netdisk | `mainland-china` | `SKILL.md` | A | [Docs](https://pan.baidu.com/apaastobui/developer#/developer/skill) · [Repo](https://github.com/baidu-netdisk/bdpan-storage) |
| **Cloudflare Agent Skills** | Cloudflare | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://developers.cloudflare.com/agents/skills/) · [Repo](https://github.com/cloudflare/skills) |
| **DiDi Skills** | DiDi | `mainland-china` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://mcp.didichuxing.com/claw) |
| **DingTalk Workspace CLI & Skills** | Alibaba / DingTalk | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Repo](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli) |
| **Feishu / Lark CLI & Agent Skills** | ByteDance / Lark | `mainland-china / international` | `SKILL.md`, CLI + Skills | A | [Docs](https://open.feishu.cn/document/no_class/mcp-archive/feishu-cli-installation-guide.md) · [Repo](https://github.com/larksuite/cli) |
| **Figma Agent Skills** | Figma | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://developers.figma.com/docs/figma-mcp-server/create-skills/) · [Repo](https://github.com/figma/mcp-server-guide) |
| **MiniMax Skills** | MiniMax | `mainland-china / international` | `SKILL.md`, CLI + Skills | A | [Docs](https://www.minimax.io/) · [Repo](https://github.com/MiniMax-AI/skills) |
| **ModelScope Skills** | ModelScope (Alibaba) | `mainland-china / international` | `SKILL.md` | A | [Marketplace](https://modelscope.cn/mcp) · [Repo](https://github.com/modelscope/modelscope-skills) |
| **Notion Agent Skills & Plugins** | Notion | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://developers.notion.com/docs/mcp) · [Repo](https://github.com/makenotion/skills) |
| **Salesforce Agentforce Skills** | Salesforce | `global` | 平台技能 | A | [Docs](https://developer.salesforce.com/blogs/2026/05/intent-driven-tool-selection-using-abilities-in-agentforce-vibes) |
| **Stripe Agent Skills** | Stripe | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.stripe.com/agents) · [Repo](https://github.com/stripe/ai) |
| **Supabase Agent Skills** | Supabase | `global` | `SKILL.md` | A | [Docs](https://supabase.com/docs/guides/ai-tools/ai-skills) · [Repo](https://github.com/supabase/agent-skills) |
| **Tencent CloudBase Skills** | Tencent Cloud / CloudBase | `mainland-china` | `SKILL.md` | A | [Docs](https://docs.cloudbase.net/ai/skill) · [Repo](https://github.com/TencentCloudBase/cloudbase-skills) |
| **Tencent Meeting AI Skills** | Tencent / Tencent Meeting | `mainland-china` | `SKILL.md`, CLI + Skills, 基于 MCP 的技能 | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Repo](https://github.com/tencentcloud/tencentmeeting-cli) |
| **WeChat Mini Program DevTools & AI Mode Skills** | Tencent / WeChat | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools-skills.html) · [Repo](https://github.com/wechat-miniprogram/ai-mode-skills) |
| **WeChat Pay Skills** | Tencent / WeChat Pay | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) · [Repo](https://github.com/wechatpay-apiv3/wechatpay-skills) |
| **WeChat Read Skill** | Tencent / WeChat Read | `mainland-china` | `SKILL.md`, 技能包下载 | A | [Docs](https://weread.qq.com/r/weread-skills) · [Repo](https://github.com/Tencent/WeChatReading) |
| **WeCom CLI & Agent Skills** | Tencent / WeCom | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://github.com/WecomTeam/wecom-cli/blob/main/docs/skills.md) · [Repo](https://github.com/WecomTeam/wecom-cli) |
| **Zhipu / Z.ai GLM Skills** | Zhipu AI / Z.ai | `mainland-china / international` | `SKILL.md` | A | [Docs](https://docs.bigmodel.cn/cn/coding-plan/mcp/vision-mcp-server) · [Repo](https://github.com/zai-org/GLM-skills) |
| Meituan Paotui Skill | Meituan | `mainland-china` | `SKILL.md` | B | [Repo](https://github.com/meituan/MT-Paotui-For-Client) |
| Sentry Agent Skills | Sentry | `global` | `SKILL.md` | B | [Docs](https://docs.sentry.io/platforms/javascript/guides/cloudflare/tracing/instrumentation/ai-agents-module/) |

## 中国区垂直应用：官方状态核查表

### 已确认官方 / 部分官方 (17)

| 应用 | 领域 | 官方状态 | MCP 状态 | Skill 状态 | 风险提示 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Feishu / Lark** | 办公协作 | 官方已支持 | 官方 Server | 官方 Skill | 企业数据, 写操作 | A | [Docs](https://open.feishu.cn/document/mcp_open_tools/end-user-call-remote-mcp-server) · [Repo](https://github.com/larksuite/lark-openapi-mcp) |
| **DingTalk** | 办公协作 | 官方已支持 | 官方 Server | 官方 Skill | 企业数据, 写操作 | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Docs](https://mcp.dingtalk.com/) |
| **WPS Office / WPS 365** | 文档办公 | 官方已支持 | 官方 Server | 暂未发现 | 企业数据, 写操作 | A | [Docs](https://open.wps.cn/) |
| **Tencent Docs** | 文档办公 | 官方已支持 | 官方 Server | 官方 Skill | 企业数据, 写操作 | A | [Docs](https://docs.qq.com/open/auth/mcp.html) · [Docs](https://developer.cloud.tencent.com/mcp/server/11803) |
| **Tencent Meeting** | 视频会议 | 官方已支持 | 官方 Server | 官方 Skill | 企业数据, 个人数据, 写操作 | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Docs](https://cloud.tencent.com/document/product/1095/) |
| **Tencent RTC / Instant Messaging** | 即时通讯 | 官方已支持 | 官方 Server | 未知 | 凭据/密钥, 代码访问 | A | [Docs](https://cloud.tencent.com/document/product/269/126983) · [Docs](https://intl.cloud.tencent.com/document/product/1047/78210) |
| **WeChat Pay** | 支付金融 | 官方已支持 | 官方插件 | 官方 Skill | 支付交易, 财务数据, 写操作 | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) · [Repo](https://github.com/wechatpay-apiv3/wechatpay-skills) |
| **Alipay / Alipay+** | 支付金融 | 官方已支持 | 官方 Server | 暂未发现 | 支付交易, 财务数据, 写操作 | A | [Docs](https://opendocs.alipay.com/open/0h3irn) · [npm](https://www.npmjs.com/package/@alipay/mcp-server-alipay) |
| **DiDi** | 网约出行 | 官方已支持 | 官方 Server | 官方 Skill | 支付交易, 个人数据, 现实世界操作 | A | [Docs](https://mcp.didichuxing.com/) · [Docs](https://mcp.didichuxing.com/claw) |
| **AMap (AutoNavi)** | 地图位置 | 官方已支持 | 官方 Server | 官方 Skill | 只读, 个人数据 | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) · [npm](https://www.npmjs.com/package/@amap/amap-maps-mcp-server) |
| **Baidu Maps** | 地图位置 | 官方已支持 | 官方 Server | 暂未发现 | 只读, 个人数据 | A | [Docs](https://lbsyun.baidu.com/faq/api?title=mcpserver/base) · [Repo](https://github.com/baidu-maps/mcp) |
| **Baidu Netdisk** | 云盘存储 | 官方已支持 | 官方 Server | 官方 Skill | 个人数据, 写操作 | A | [Repo](https://github.com/baidu-netdisk/mcp) · [Repo](https://github.com/baidu-netdisk/bdpan-storage) |
| **Kuaidi100** | 快递物流 | 官方已支持 | 官方 Server | 暂未发现 | 个人数据 | A | [Repo](https://github.com/kuaidi100-api/kuaidi100-MCP) · [Docs](https://docs.cloudbase.net/en/ai/mcp/develop/server-templates/cloudrun-mcp-kuaidi100) |
| **Enterprise WeChat / WeCom** | 办公协作 | 部分官方 | 仅第三方 | 官方 Skill | 企业数据, 写操作 | A | [Repo](https://github.com/WecomTeam/wecom-cli) · [Docs](https://github.com/WecomTeam/wecom-cli/blob/main/docs/skills.md) |
| **WeChat Read** | 数字阅读 | 部分官方 | 仅第三方 | 官方 Skill | 个人数据, 凭据/密钥, Cookie/爬虫风控 | A | [Docs](https://weread.qq.com/r/weread-skills) · [Repo](https://github.com/Tencent/WeChatReading) |
| **WeChat Mini Program DevTools** | 开发工具 | 部分官方 | 仅第三方 | 官方 Skill | 代码访问, 本地文件 | A | [Docs](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools-skills.html) · [Repo](https://github.com/wechat-miniprogram/ai-mode-skills) |
| **Meituan** | 本地生活 | 部分官方 | 仅第三方 | 官方 Skill | 现实世界操作, Cookie/爬虫风控 | B | [Repo](https://github.com/meituan/MT-Paotui-For-Client) |

### 仅第三方 / 未见官方 — 防假官方提醒 (8)

> **风险提示**：截至 2026-12-17，以下应用**均未确认发布公开的第一方官方 MCP Server 或官方 Agent Skill**。社区常见实现多依赖浏览器自动化或个人 Cookie，存在账号封禁与数据安全风险，请勿当作官方能力接入。

| 应用 | 领域 | 官方状态 | MCP 状态 | Skill 状态 | 风险提示 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **WeChat Official Accounts** | 内容社区 | 仅第三方 | 仅第三方 | 暂未发现 | 凭据/密钥, 写操作 | X | 无官方链接 |
| **Xiaohongshu (RED)** | 内容社区 | 仅第三方 | 仅第三方 | 暂未发现 | Cookie/爬虫风控, 浏览器自动化, 写操作 | X | 无官方链接 |
| **Douyin** | 视频平台 | 仅第三方 | 仅第三方 | 仅第三方 | Cookie/爬虫风控, 浏览器自动化, 写操作 | X | 无官方链接 |
| **Bilibili** | 视频平台 | 仅第三方 | 仅第三方 | 暂未发现 | Cookie/爬虫风控, 凭据/密钥, 写操作 | X | 无官方链接 |
| **China Railway 12306** | 铁路票务 | 仅第三方 | 仅第三方 | 暂未发现 | Cookie/爬虫风控, 个人数据 | X | 无官方链接 |
| **Ctrip / Trip.com** | 酒旅出行 | 未见官方 | 未确认 | 暂未发现 | Cookie/爬虫风控, 个人数据 | X | 无官方链接 |
| **SF Express** | 快递物流 | 未见官方 | 未确认 | 暂未发现 | 个人数据 | X | [参考](https://open.sf-express.com/) |
| **JD / Taobao / Tmall / Cainiao** | 电商平台 | 未见官方 | 未确认 | 暂未发现 | Cookie/爬虫风控, 支付交易, 个人数据 | X | 无官方链接 |

## 国内版 / 海外版域名对照表

<details>
<summary>展开查看国内版与海外版已核验域名对照（共 13 个平台）</summary>

| 平台 / 条目 | 中国大陆版 | 海外版 |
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

## 观察名单（Watchlist）

<details>
<summary>展开查看待核实与持续观察目标（共 4 条）</summary>

| 名称 | 组织 | 服务范围 | 观察目标 | 状态 | 说明 | 核验日期 |
| --- | --- | --- | --- | --- | --- | --- |
| DeepSeek Official API MCP Server | DeepSeek | `global` | `mcp-server` | `partial` | DeepSeek officially released `deepseek-ai/deepseek-harness` (MCP client + SKILL.md), but still has no official first-party MCP server exposing the DeepSeek API; all `deepseek-mcp-server` packages remain third-party. | 2026-12-17 |
| Discord Official MCP Server | Discord | `global` | `mcp-server` | `unverified` | Numerous community Discord MCP servers exist, but no first-party official Discord MCP documentation or hosted endpoint has been confirmed. | 2026-12-17 |
| X (Twitter) Official MCP Server | X Corp | `global` | `mcp-server` | `unverified` | Third-party X API MCP wrappers are common; monitoring developer.x.com for an official first-party MCP server. | 2026-12-17 |
| Apple Developer / Xcode Official MCP | Apple | `global` | `both` | `monitoring` | Monitoring Apple Developer documentation for official first-party MCP server or Agent Skills support beyond community Xcode bridges. | 2026-12-17 |

</details>

## 结构化数据、Agent 消费与贡献指南

- **结构化源数据**：
  - [data/official-mcp-servers.yml](data/official-mcp-servers.yml)
  - [data/agent-skills.yml](data/agent-skills.yml)
  - [data/china-vertical-apps.yml](data/china-vertical-apps.yml)
  - [data/watchlist.yml](data/watchlist.yml)
- **面向 Agent 的自动生成产物**：
  - [dist/index.json](dist/index.json) — Schema v1 完整 JSON 索引（含托管 Endpoint、传输协议、鉴权方式、风险标签与多区域版本）
  - [llms.txt](llms.txt) — 面向大模型与编码 Agent 的精简上下文索引
- **参与贡献**：提交 PR 前请先阅读 [docs/criteria.md](docs/criteria.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md)。贡献者只需修改 `data/*.yml` 并确保 `npm run validate:data` 通过；README 与索引产物会在合入后由 CI 自动同步（本地亦可运行 `npm run build` 预览）。新上线的小众 SaaS MCP 服务建议优先发布到 [Official MCP Registry](https://registry.modelcontextprotocol.io/)，而非向本精选仓库提交推广 PR。
