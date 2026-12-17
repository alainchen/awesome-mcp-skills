<!-- 自动生成文件：请勿直接手工编辑 README.zh-CN.md。请修改 data/*.yml 后运行 `npm run build`。 -->

# Awesome 官方 MCP Servers 与 Agent Skills

[English](README.md) | [简体中文](README.zh-CN.md) | [收录标准](docs/criteria.md) | [JSON 索引](dist/index.json) | [llms.txt](llms.txt) | [更新日志](CHANGELOG.md)

> **197** 个官方 MCP 服务与平台 · **118** 个官方 Agent Skills 生态与技能库 · **25** 个中国区垂直应用真假官方核查 · 最近核验：**2026-12-17**

一个坚持 **Official-First（官方优先）** 与证据分级的 MCP Server、MCP 平台、官方注册表及 Agent Skills（`SKILL.md` / `AGENTS.md`）生态索引，系统覆盖**全球服务**、**中国大陆版**与**国内/海外双版本**能力。

## 项目特点

- **官方优先与证据分级**：主表所有条目均有第一方官方文档、官方仓库或官方托管端点背书，并标注证据等级（`A`/`B`/`C`）。
- **前沿实验室、Neolabs 与 AI-for-AI 专区**：独立呈现前沿大模型实验室、2024–2026 新锐研究实验室（Neolabs）、AI-for-AI 基础设施（沙箱、评测、追踪、推理、AI 搜索）及官方 3D/游戏引擎生态。
- **国内/海外双版本与亚太覆盖**：按服务/API 实际归属标注 `service_scope`，在 `editions` 中明确区分中国大陆与海外域名，并覆盖中日韩一线官方平台。
- **中国区垂直应用真假官方核查表**：明确区分“已官方支持”“仅官方 Skill/部分官方”与“仅第三方封装（含 Cookie/风控风险）”，防止开发者与 Agent 误信假官方实现。
- **面向 Agent 的机器可读产物**：结构化 YAML 源数据自动编译为中英双语 README、[`dist/index.json`](dist/index.json) 与 [`llms.txt`](llms.txt)。

## 目录

- [证据等级与服务范围](#证据等级与服务范围)
- [官方 MCP Servers、平台与注册表](#官方-mcp-servers平台与注册表)
  - [协议标准、官方注册表与网关](#协议标准官方注册表与网关-10)
  - [前沿 AI 实验室、Neolabs 与 AI-for-AI 基础设施](#前沿-ai-实验室neolabs-与-ai-for-ai-基础设施-36)
  - [云平台、大模型平台与企业级 Agent 平台](#云平台大模型平台与企业级-agent-平台-22)
  - [开发工具、IDE、云基础设施与部署](#开发工具ide云基础设施与部署-34)
  - [数据库、数据平台与可观测性](#数据库数据平台与可观测性-31)
  - [浏览器自动化与 AI 网页搜索基础设施](#浏览器自动化与-ai-网页搜索基础设施-9)
  - [办公协作、项目管理、CRM 与设计](#办公协作项目管理crm-与设计-31)
  - [3D、游戏引擎与专业创作套件](#3d游戏引擎与专业创作套件-6)
  - [商业支付、金融科技、出行地图与垂直服务](#商业支付金融科技出行地图与垂直服务-18)
- [官方 Agent Skills 与自定义生态](#官方-agent-skills-与自定义生态)
  - [开放标准与分发枢纽](#开放标准与分发枢纽-4)
  - [前沿实验室、Neolabs 与 AI-for-AI 技能库](#前沿实验室neolabs-与-ai-for-ai-技能库-28)
  - [Agent 宿主、IDE 与 CLI 平台（Skills / 插件 / 规则）](#agent-宿主ide-与-cli-平台skills--插件--规则-36)
  - [官方第一方服务与平台技能库](#官方第一方服务与平台技能库-50)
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

### 协议标准、官方注册表与网关 (10)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Docker MCP Catalog and Toolkit** | Docker | `global` | stdio, Streamable HTTP · 本地会话, OAuth | 第三方应用, 本地文件, 代码访问 | A | [Docs](https://docs.docker.com/ai/mcp-catalog-and-toolkit/) · [Repo](https://github.com/docker/mcp-registry) |
| **GitHub MCP Registry** | GitHub | `global` | REST API · OAuth, 无需鉴权 | 只读, 第三方应用, 企业数据 | A | [Registry](https://github.com/mcp) |
| **Higress AI Gateway & MCP Marketplace** | Alibaba / CNCF (Higress) | `global` | Streamable HTTP, SSE · API Key, OAuth | 第三方应用, 企业数据 | A | [Docs](https://mcp.higress.ai/) · [Repo](https://github.com/alibaba/higress) |
| **Kakao PlayMCP** | Kakao Corp. | `international` | Streamable HTTP · OAuth | 个人数据, 第三方应用, 写操作 | A | [Docs](https://playmcp.kakao.com/) |
| **Model Context Protocol (Spec & MCP Apps)** | Agentic AI Foundation (Linux Foundation) | `global` | Streamable HTTP, stdio · OAuth, 无需鉴权 | 只读 | A | [Spec](https://modelcontextprotocol.io/specification) |
| **ModelScope MCP Marketplace** | ModelScope (Alibaba) | `mainland-china / international` | Streamable HTTP, SSE, stdio · API Key, OAuth | 第三方应用 | A | [Marketplace](https://modelscope.cn/mcp) · [Repo](https://github.com/modelscope/modelscope-mcp-server) |
| **Nacos MCP Registry** | Alibaba / Nacos | `global` | Streamable HTTP, SSE, REST API · Token, API Key | 企业数据, 第三方应用 | A | [Docs](https://nacos.io/docs/latest/manual/user/ai/mcp-registry/) · [Repo](https://github.com/alibaba/nacos) |
| **Official MCP Registry** | Model Context Protocol (AAIF) | `global` | REST API · 无需鉴权 | 只读, 第三方应用 | A | [Registry](https://registry.modelcontextprotocol.io/) · [Repo](https://github.com/modelcontextprotocol/registry) |
| Apache APISIX MCP Gateway & Server | API7 / Apache APISIX | `global` | Streamable HTTP, SSE, stdio · API Key | 云资源变更, 企业数据 | A | [Docs](https://apisix.apache.org/docs/apisix/plugins/openapi-to-mcp/) · [Repo](https://github.com/api7/apisix-mcp) |
| Postman Official MCP Server List | Postman | `global` | REST API · 无需鉴权 | 只读, 第三方应用 | A | [Directory](https://www.postman.com/getmcp/official-mcp-server-list/overview) |

### 前沿 AI 实验室、Neolabs 与 AI-for-AI 基础设施 (36)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **E2B MCP Server** | E2B | `global` | stdio, Streamable HTTP · API Key, 无需鉴权 | 代码访问, 云资源变更 | A | [Docs](https://e2b.dev/docs) · [Repo](https://github.com/e2b-dev/mcp-server) |
| **ElevenLabs Hosted MCP** | ElevenLabs | `global` | Streamable HTTP · OAuth | 写操作 | A | [Docs](https://elevenlabs.io/docs/eleven-api/resources/agent-tooling) · [Repo](https://github.com/elevenlabs/skills) |
| **Factory Droid MCP** | Factory | `global` | stdio, Streamable HTTP, SSE · 本地会话, OAuth, API Key | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.factory.ai/cli/configuration/mcp) |
| **Harmonic Aristotle MCP** | Harmonic | `global` | Streamable HTTP · OAuth | 代码访问 | A | [Docs](https://aristotle.harmonic.fun/agent-setup.md) |
| **Hugging Face MCP Server** | Hugging Face | `global` | Streamable HTTP, stdio · OAuth, Token | 只读, 第三方应用 | A | [Docs](https://huggingface.co/docs/hub/agents-mcp) · [Repo](https://github.com/evalstate/hf-mcp-server) |
| **Kling AI MCP** | Kuaishou / Kling AI | `mainland-china / international` | Streamable HTTP · OAuth | 写操作 | A | [Repo](https://github.com/klingai-tech/claude-plugin) |
| **LangChain / LangSmith MCP** | LangChain | `global` | Streamable HTTP, stdio · API Key, OAuth, 无需鉴权 | 遥测日志, 企业数据 | A | [Docs](https://python.langchain.com/docs/concepts/mcp/) · [Repo](https://github.com/langchain-ai/langsmith-mcp-server) |
| **LlamaIndex / LlamaCloud MCP** | LlamaIndex | `global` | Streamable HTTP, stdio · OAuth, API Key, 无需鉴权 | 企业数据 | A | [Docs](https://developers.llamaindex.ai/) · [Repo](https://github.com/run-llama/mcp-llamaindex-ai) |
| **Mistral Vibe MCP** | Mistral AI | `global` | Streamable HTTP, stdio · OAuth, API Key, 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.mistral.ai/vibe/) · [Repo](https://github.com/mistralai/mistral-vibe) |
| **Modal MCP Server (incl. Sandboxes)** | Modal Labs | `global` | Streamable HTTP · OAuth | 云资源变更, 代码访问, 部署发布 | A | [Docs](https://modal.com/docs/examples/mcp_server_stateless) · [Repo](https://github.com/modal-labs/modal-dojo) |
| **Nous Research Hermes Agent MCP** | Nous Research | `global` | stdio, Streamable HTTP · 本地会话, API Key | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://hermes-agent.nousresearch.com/) · [Repo](https://github.com/NousResearch/hermes-agent) |
| **Parallel Web Systems MCP** | Parallel Web Systems | `global` | Streamable HTTP · 无需鉴权, OAuth, API Key | 只读 | A | [Docs](https://docs.parallel.ai/) · [Repo](https://github.com/parallel-web/search-mcp) |
| **Perplexity MCP Server** | Perplexity | `global` | Streamable HTTP, stdio · OAuth, API Key | 只读 | A | [Docs](https://docs.perplexity.ai/guides/mcp-server) · [Repo](https://github.com/perplexityai/modelcontextprotocol) |
| **Poolside Agent CLI MCP** | Poolside | `global` | Streamable HTTP, stdio, SSE · OAuth, API Key, 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.poolside.ai/configure/mcp-servers) |
| **Prime Intellect Agent MCP** | Prime Intellect | `global` | Streamable HTTP, stdio · OAuth, API Key | 代码访问, 本地文件, 第三方应用 | B | [Repo](https://github.com/PrimeIntellect-ai/prime-agent) |
| **Pydantic AI & Logfire MCP** | Pydantic | `global` | Streamable HTTP, stdio, SSE · OAuth, API Key | 遥测日志, 企业数据 | A | [Docs](https://pydantic.dev/docs/logfire/guides/mcp-server) · [Repo](https://github.com/pydantic/pydantic-ai) |
| **Reflection AI Developer MCP** | Reflection AI | `global` | Streamable HTTP · 无需鉴权 | 只读 | A | [Docs](https://developers.reflection.ai/) |
| **Weights & Biases (W&B / Weave) MCP** | Weights & Biases | `global` | Streamable HTTP, stdio · API Key | 遥测日志, 企业数据 | A | [Docs](https://docs.wandb.ai/) · [Repo](https://github.com/wandb/wandb-mcp-server) |
| **World Labs Atlas MCP** | World Labs | `global` | Streamable HTTP · OAuth | 写操作 | A | [Docs](https://docs.atlas.worldlabs.ai/) |
| **xAI Grok Build & Docs MCP** | xAI | `global` | Streamable HTTP, stdio · 无需鉴权, API Key, 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.x.ai/build/overview) · [Repo](https://github.com/xai-org/grok-build) |
| AssemblyAI MCP Server | AssemblyAI | `global` | Streamable HTTP, stdio · OAuth, API Key, 无需鉴权 | 写操作 | A | [Docs](https://www.assemblyai.com/docs/) · [Repo](https://github.com/AssemblyAI/assemblyai-mcp) |
| Augment Code MCP | Augment Code | `global` | Streamable HTTP, stdio · OAuth, API Key, 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.augmentcode.com/setup-augment/mcp) |
| Baseten MCP Servers | Baseten | `global` | Streamable HTTP · OAuth, API Key, 无需鉴权 | 云资源变更, 部署发布 | A | [Repo](https://github.com/basetenlabs/baseten-skills) |
| Braintrust MCP Server | Braintrust | `global` | Streamable HTTP · OAuth, API Key | 遥测日志, 企业数据 | A | [Docs](https://www.braintrust.dev/docs) · [Repo](https://github.com/braintrustdata/braintrust-skills) |
| Cartesia MCP Server | Cartesia | `global` | Streamable HTTP, stdio · OAuth, API Key | 写操作 | A | [Docs](https://docs.cartesia.ai/) · [Repo](https://github.com/cartesia-ai/cartesia-mcp) |
| Daytona MCP Server | Daytona | `global` | stdio · API Key, 本地会话 | 代码访问, 云资源变更 | A | [Docs](https://www.daytona.io/docs/en/mcp) · [Repo](https://github.com/daytonaio/clients) |
| Deepgram MCP Server | Deepgram | `global` | stdio, Streamable HTTP · API Key, 无需鉴权 | 写操作 | A | [Docs](https://developers.deepgram.com/) · [Repo](https://github.com/deepgram/mcp) |
| Fal.ai MCP Servers | Fal.ai | `global` | Streamable HTTP, SSE · OAuth, API Key, 无需鉴权 | 写操作 | A | [Docs](https://fal.ai/docs) · [Repo](https://github.com/fal-ai-community/skills) |
| Groq MCP Servers & Remote MCP API | Groq | `global` | stdio, Streamable HTTP, SSE · API Key | 第三方应用 | A | [Docs](https://console.groq.com/docs/mcp) · [Repo](https://github.com/groq/groq-mcp-server) |
| Langfuse MCP Server | Langfuse | `global` | Streamable HTTP · API Key, Token | 遥测日志, 企业数据 | A | [Docs](https://langfuse.com/docs/api-and-data-platform/features/mcp-server) · [Repo](https://github.com/langfuse/skills) |
| Letta (MemGPT) MCP | Letta | `global` | Streamable HTTP, stdio, SSE · API Key, Token | 企业数据, 写操作 | A | [Docs](https://docs.letta.com/v1-sdk/tools/mcp-tools) · [Repo](https://github.com/letta-ai/letta-code) |
| Mastra MCP | Mastra | `global` | Streamable HTTP, stdio · API Key, OAuth, 无需鉴权 | 代码访问, 遥测日志 | A | [Docs](https://mastra.ai/docs/connections/mcp) · [Repo](https://github.com/mastra-ai/mastra) |
| Optuna MCP Server | Preferred Networks (PFN) | `global` | stdio · 无需鉴权 | 代码访问, 本地文件 | A | [Docs](https://tech.preferred.jp/ja/blog/announcing-optuna-4-4/) · [Repo](https://github.com/optuna/optuna-mcp) |
| PaddleOCR MCP Server | Baidu / PaddlePaddle | `global` | stdio, Streamable HTTP · 无需鉴权 | 本地文件 | A | [Docs](https://paddlepaddle.github.io/PaddleOCR/latest/en/version3.x/integrations/mcp_server.html) · [Repo](https://github.com/PaddlePaddle/PaddleOCR) |
| RAGFlow Built-in MCP Server | InfiniFlow | `global` | Streamable HTTP, SSE · API Key | 企业数据, 数据库 | A | [Docs](https://ragflow.io/docs/dev/category/mcp) · [Repo](https://github.com/infiniflow/ragflow) |
| Replicate MCP Server | Replicate | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | 写操作 | A | [Docs](https://replicate.com/docs/reference/mcp) |

### 云平台、大模型平台与企业级 Agent 平台 (22)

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

### 开发工具、IDE、云基础设施与部署 (34)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Auth0 MCP Server** | Auth0 (Okta) | `global` | Streamable HTTP, stdio · OAuth, 本地会话 | 凭据/密钥, 企业数据, 写操作 | A | [Docs](https://auth0.com/docs) · [Repo](https://github.com/auth0/auth0-mcp-server) |
| **Azure MCP Server** | Microsoft | `global` | stdio, Streamable HTTP · OAuth | 云资源变更, 企业数据, 部署发布 | A | [Docs](https://learn.microsoft.com/azure/developer/azure-mcp-server/) · [Repo](https://github.com/microsoft/mcp) |
| **CodeBuddy / WorkBuddy Code MCP** | Tencent Cloud | `mainland-china / international` | stdio, SSE, Streamable HTTP · 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://cloud.tencent.com/document/product/1749) |
| **Firebase MCP Server** | Google / Firebase | `global` | stdio · OAuth | 云资源变更, 数据库, 代码访问 | B | [Docs](https://firebase.google.com/docs/ai-assistance/mcp-server) |
| **GitHub MCP Server** | GitHub | `global` | Streamable HTTP, stdio · OAuth, API Key | 代码访问, 企业数据, 写操作 | A | [Docs](https://docs.github.com/en/copilot/concepts/about-mcp) · [Repo](https://github.com/github/github-mcp-server) |
| **GitLab MCP Server** | GitLab | `global` | Streamable HTTP · OAuth, Token | 代码访问, 企业数据, 写操作 | A | [Docs](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/) |
| **HashiCorp Terraform MCP Server** | HashiCorp (IBM) | `global` | stdio, Streamable HTTP · 无需鉴权, Token | 云资源变更, 部署发布, 代码访问 | A | [Docs](https://developer.hashicorp.com/terraform/mcp-server) · [Repo](https://github.com/hashicorp/terraform-mcp-server) |
| **JetBrains IDE MCP Server** | JetBrains | `global` | Streamable HTTP, stdio, SSE · 本地会话 | 代码访问, 本地文件, 写操作 | A | [Docs](https://www.jetbrains.com/help/idea/mcp-server.html) |
| **LaunchDarkly MCP Server** | LaunchDarkly | `global` | Streamable HTTP, stdio · OAuth, API Key | 部署发布, 写操作, 企业数据 | A | [Docs](https://launchdarkly.com/docs) · [Repo](https://github.com/launchdarkly/ai-tooling) |
| **Microsoft Learn MCP Server** | Microsoft | `global` | Streamable HTTP · 无需鉴权 | 只读 | A | [Docs](https://learn.microsoft.com/en-us/learn/mcp/overview) · [Repo](https://github.com/MicrosoftDocs/mcp) |
| **n8n Built-in MCP Server & Trigger** | n8n | `global` | Streamable HTTP, SSE · OAuth, Token | 第三方应用, 写操作 | A | [Docs](https://docs.n8n.io/build/ways-of-building-workflows/connect-to-n8n-mcp-server/) |
| **Qoder MCP** | Alibaba / Qoder | `mainland-china / international` | stdio, SSE, Streamable HTTP · 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.qoder.com/cli/mcp-reference) |
| **Qwen Code & Qwen-Agent MCP** | Alibaba / Qwen | `global` | stdio, Streamable HTTP, SSE · API Key, 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://qwenlm.github.io/qwen-code-docs) · [Repo](https://github.com/QwenLM/qwen-code) |
| **Replit MCP Server** | Replit | `global` | Streamable HTTP · OAuth | 代码访问, 云资源变更, 部署发布 | A | [Docs](https://docs.replit.com/replitai/mcp/overview) |
| **Temporal MCP Server** | Temporal | `global` | stdio, Streamable HTTP · API Key, Token, 无需鉴权 | 企业数据, 写操作, 遥测日志 | A | [Docs](https://docs.temporal.io/ai) · [Repo](https://github.com/temporalio/temporal-mcp) |
| **TRAE IDE MCP** | ByteDance / TRAE | `mainland-china / international` | stdio, SSE, Streamable HTTP · 本地会话 | 代码访问, 本地文件, 第三方应用 | A | [Docs](https://docs.trae.ai/ide/model-context-protocol) |
| **Vercel MCP** | Vercel | `global` | Streamable HTTP · OAuth | 云资源变更, 部署发布 | A | [Docs](https://vercel.com/docs/mcp/vercel-mcp/) |
| Ant Design & AntV MCP Servers | Ant Group (Ant Design / AntV) | `global` | stdio · 无需鉴权 | 只读 | A | [Docs](https://ant.design/docs/react/mcp) · [Repo](https://github.com/ant-design/ant-design-cli) |
| Buildkite MCP Server | Buildkite | `global` | Streamable HTTP, stdio · OAuth, Token | 代码访问, 部署发布, 遥测日志 | A | [Docs](https://buildkite.com/docs/apis/mcp-server) · [Repo](https://github.com/buildkite/buildkite-mcp-server) |
| Clerk MCP Server | Clerk | `global` | Streamable HTTP · OAuth | 凭据/密钥, 企业数据, 写操作 | A | [Docs](https://clerk.com/docs) · [Repo](https://github.com/clerk/skills) |
| Context7 MCP Server | Upstash | `global` | Streamable HTTP, stdio · 无需鉴权, API Key | 只读 | A | [Docs](https://context7.com/) · [Repo](https://github.com/upstash/context7) |
| Fly.io MCP Server & CLI | Fly.io | `global` | Streamable HTTP, stdio · OAuth, Token | 云资源变更, 部署发布 | A | [Docs](https://fly.io/docs/model-context-protocol/) · [Repo](https://github.com/superfly/skills) |
| Gitee MCP Server | OSCHINA / Gitee | `mainland-china` | Streamable HTTP, stdio · Token | 代码访问, 企业数据, 写操作 | A | [Repo](https://github.com/oschina/mcp-gitee-ent) · [Repo](https://github.com/oschina/mcp-gitee) |
| Inngest MCP Server | Inngest | `global` | Streamable HTTP, stdio · OAuth, API Key, 本地会话 | 代码访问, 遥测日志, 写操作 | A | [Docs](https://www.inngest.com/docs/ai-dev-tools/mcp) · [Repo](https://github.com/inngest/inngest) |
| Lovable MCP Server | Lovable | `global` | Streamable HTTP · OAuth, API Key | 代码访问, 部署发布, 写操作 | A | [Docs](https://docs.lovable.dev/integrations/lovable-mcp-server) · [Repo](https://github.com/lovablelabs/mcp) |
| Netlify MCP Server | Netlify | `global` | Streamable HTTP, stdio · OAuth, API Key | 云资源变更, 部署发布 | A | [Docs](https://docs.netlify.com/welcome/build-with-ai/netlify-mcp-server/) · [Repo](https://github.com/netlify/netlify-mcp) |
| Pulumi MCP Server | Pulumi | `global` | Streamable HTTP, stdio · OAuth, Token | 云资源变更, 部署发布, 代码访问 | A | [Docs](https://www.pulumi.com/docs/ai/mcp-server/) · [Repo](https://github.com/pulumi/agent-skills) |
| Railway MCP Server | Railway | `global` | Streamable HTTP, stdio · OAuth, 本地会话 | 云资源变更, 部署发布 | A | [Docs](https://docs.railway.com/reference/mcp-server) · [Repo](https://github.com/railwayapp/railway-skills) |
| Raycast MCP (Client & Built-in Server) | Raycast | `global` | stdio, Streamable HTTP · 本地会话, OAuth | 本地文件, 个人数据, 第三方应用 | B | [Docs](https://manual.raycast.com/ai/model-context-protocol) |
| Render MCP Server | Render | `global` | Streamable HTTP, SSE, stdio · OAuth, API Key | 云资源变更, 部署发布, 数据库 | A | [Docs](https://render.com/docs/mcp-server) · [Repo](https://github.com/render-oss/render-mcp-server) |
| Resend MCP Server | Resend | `global` | Streamable HTTP, stdio · OAuth, API Key | 写操作, 个人数据 | A | [Docs](https://resend.com/docs/mcp-server) · [Repo](https://github.com/resend/resend-mcp) |
| Semgrep MCP Server | Semgrep | `global` | Streamable HTTP, stdio · OAuth, Token | 代码访问, 本地文件 | A | [Docs](https://semgrep.dev/docs/) · [Repo](https://github.com/semgrep/semgrep) |
| Trigger.dev MCP Server | Trigger.dev | `global` | Streamable HTTP, stdio · OAuth, API Key, 无需鉴权 | 部署发布, 写操作, 遥测日志 | A | [Docs](https://trigger.dev/docs) · [Repo](https://github.com/triggerdotdev/skills) |
| WorkOS MCP Server | WorkOS | `global` | Streamable HTTP · OAuth | 凭据/密钥, 企业数据, 写操作 | A | [Docs](https://workos.com/docs) · [Repo](https://github.com/workos/skills) |

### 数据库、数据平台与可观测性 (31)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Amplitude MCP Server** | Amplitude | `global` | Streamable HTTP · OAuth, 无需鉴权 | 遥测日志, 企业数据 | A | [Docs](https://amplitude.com/docs/amplitude-ai/amplitude-mcp) · [Repo](https://github.com/amplitude/builder-skills) |
| **ClickHouse MCP Server** | ClickHouse | `global` | Streamable HTTP, stdio · OAuth, Token | 数据库, 企业数据, 遥测日志 | A | [Docs](https://clickhouse.com/docs/use-cases/AI/MCP) · [Repo](https://github.com/ClickHouse/mcp-clickhouse) |
| **Confluent Cloud MCP Server** | Confluent | `global` | stdio, Streamable HTTP · API Key | 云资源变更, 企业数据, 数据库 | A | [Docs](https://docs.confluent.io/cloud/current/client-apps/mcp.html) · [Repo](https://github.com/confluentinc/mcp-confluent) |
| **Datadog MCP Server** | Datadog | `global` | Streamable HTTP · OAuth, API Key | 遥测日志, 企业数据 | A | [Docs](https://docs.datadoghq.com/bits_ai/mcp_server/) · [Repo](https://github.com/datadog-labs/mcp-server) |
| **dbt MCP Server** | dbt Labs | `global` | Streamable HTTP, stdio · OAuth, Token | 数据库, 企业数据, 代码访问 | A | [Docs](https://docs.getdbt.com/docs/dbt-ai/about-mcp) · [Repo](https://github.com/dbt-labs/dbt-mcp) |
| **Elastic / Elasticsearch MCP Server** | Elastic | `global` | Streamable HTTP, stdio · API Key | 数据库, 企业数据, 遥测日志 | A | [Docs](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools/mcp-tools) · [Repo](https://github.com/elastic/mcp-server-elasticsearch) |
| **Fivetran MCP Server** | Fivetran | `global` | Streamable HTTP · OAuth | 数据库, 企业数据, 写操作 | A | [Docs](https://fivetran.com/docs/mcp-server/) · [Repo](https://github.com/fivetran/skills) |
| **Grafana MCP Server** | Grafana Labs | `global` | Streamable HTTP, stdio, SSE · OAuth, Token | 遥测日志, 企业数据 | A | [Docs](https://grafana.com/docs/grafana/latest/ai-tools/mcp/) · [Repo](https://github.com/grafana/mcp-grafana) |
| **Milvus & Zilliz Cloud MCP Servers** | Zilliz (Milvus) | `global` | stdio, Streamable HTTP · Token, API Key, 无需鉴权 | 数据库, 企业数据, 写操作 | A | [Docs](https://milvus.io/docs/) · [Repo](https://github.com/zilliztech/mcp-server-milvus) |
| **MongoDB MCP Server** | MongoDB | `global` | stdio · Token, API Key | 数据库, 企业数据, 写操作 | A | [Docs](https://www.mongodb.com/docs/mcp-server/) |
| **Neon MCP Server** | Neon | `global` | Streamable HTTP, stdio · OAuth, API Key | 数据库, 企业数据, 写操作, 云资源变更 | A | [Docs](https://neon.com/docs/ai/neon-mcp-server) |
| **PagerDuty Remote MCP Server** | PagerDuty | `global` | Streamable HTTP · OAuth | 遥测日志, 企业数据, 写操作 | A | [Docs](https://developer.pagerduty.com/docs/mcp-tooling-remote-server) |
| **Pinecone MCP Server** | Pinecone | `global` | stdio · API Key, 无需鉴权 | 数据库, 企业数据, 写操作 | A | [Docs](https://docs.pinecone.io/guides/operations/mcp-server) · [Repo](https://github.com/pinecone-io/pinecone-mcp) |
| **Redis MCP** | Redis | `global` | stdio · Token | 数据库, 企业数据, 写操作 | A | [Docs](https://redis.io/docs/latest/integrate/redis-mcp/) |
| **Sentry MCP Server & Monitoring** | Sentry | `global` | Streamable HTTP · OAuth | 遥测日志, 企业数据 | A | [Docs](https://docs.sentry.io/product/sentry-mcp/) |
| **Snowflake-Managed MCP Server** | Snowflake | `global` | Streamable HTTP · OAuth, Token | 数据库, 企业数据, 写操作 | A | [Docs](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp) |
| **Supabase MCP** | Supabase | `global` | Streamable HTTP · OAuth | 数据库, 企业数据, 写操作 | A | [Docs](https://supabase.com/docs/guides/ai-tools/mcp) · [Repo](https://github.com/supabase-community/supabase-mcp) |
| **TiDB & TiDB Cloud MCP Server** | PingCAP | `global` | stdio, Streamable HTTP · API Key, Token | 数据库, 企业数据 | A | [Docs](https://docs.pingcap.com/tidbcloudlake/mcp-server) · [Repo](https://github.com/pingcap/pytidb) |
| Apache Doris MCP Server | Apache Software Foundation (Doris) | `global` | stdio, Streamable HTTP · Token | 数据库, 企业数据 | A | [Docs](https://github.com/apache/doris-mcp-server/blob/master/docs/getting-started/quickstart.md) · [Repo](https://github.com/apache/doris-mcp-server) |
| Axiom MCP Server | Axiom | `global` | Streamable HTTP · OAuth | 遥测日志, 企业数据 | A | [Docs](https://axiom.co/docs/console/intelligence/mcp-server) · [Repo](https://github.com/axiomhq/skills) |
| Convex MCP Server | Convex | `global` | stdio · 本地会话, Token | 数据库, 代码访问, 写操作 | A | [Docs](https://docs.convex.dev/ai/convex-mcp-server) · [Repo](https://github.com/convex/agent-skills) |
| Hex MCP Server | Hex | `global` | Streamable HTTP · OAuth | 数据库, 企业数据, 写操作 | A | [Docs](https://learn.hex.tech/docs/api-integrations/mcp-server) |
| Honeycomb MCP Server | Honeycomb | `global` | Streamable HTTP · OAuth, API Key | 遥测日志, 企业数据 | A | [Docs](https://docs.honeycomb.io/integrations/mcp/) · [Repo](https://github.com/honeycombio/agent-skill) |
| Mixpanel MCP Server | Mixpanel | `global` | Streamable HTTP · OAuth | 遥测日志, 企业数据 | A | [Docs](https://docs.mixpanel.com/docs/mcp) · [Repo](https://github.com/mixpanel/ai-plugins) |
| MotherDuck & DuckDB MCP Server | MotherDuck | `global` | Streamable HTTP, stdio · OAuth, Token | 数据库, 企业数据 | A | [Docs](https://motherduck.com/docs/) · [Repo](https://github.com/motherduckdb/mcp-server-motherduck) |
| OceanBase MCP Server Suite | OceanBase (Ant Group) | `global` | stdio, SSE · Token | 数据库, 企业数据, 云资源变更 | A | [Repo](https://github.com/oceanbase/awesome-oceanbase-mcp) · [Repo](https://github.com/oceanbase/mcp-oceanbase) |
| PlanetScale MCP Server | PlanetScale | `global` | Streamable HTTP · OAuth, Token | 数据库, 企业数据 | A | [Docs](https://planetscale.com/docs/connect/mcp) · [Repo](https://github.com/planetscale/skills) |
| PostHog MCP Server | PostHog | `global` | Streamable HTTP · OAuth, API Key | 遥测日志, 企业数据, 写操作 | A | [Docs](https://posthog.com/docs/model-context-protocol) · [Repo](https://github.com/PostHog/mcp) |
| Prisma MCP Server | Prisma | `global` | Streamable HTTP · OAuth | 数据库, 云资源变更, 写操作 | A | [Docs](https://www.prisma.io/docs/ai/tools/mcp-server) |
| Qdrant MCP Server | Qdrant | `global` | Streamable HTTP, stdio · API Key, 无需鉴权 | 数据库, 企业数据, 写操作 | A | [Docs](https://qdrant.tech/documentation/qdrant-mcp/) · [Repo](https://github.com/qdrant/mcp-server-qdrant) |
| Turso MCP Server | Turso | `global` | Streamable HTTP, stdio · OAuth, 本地会话 | 数据库, 写操作 | A | [Docs](https://docs.turso.tech/integrations/mcp) · [Repo](https://github.com/tursodatabase/agent-skills) |

### 浏览器自动化与 AI 网页搜索基础设施 (9)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Chrome DevTools MCP** | Google (Chrome DevTools) | `global` | stdio · 无需鉴权 | 浏览器自动化, 本地文件, 代码访问 | A | [Docs](https://developer.chrome.com/docs/devtools/agents) · [Repo](https://github.com/ChromeDevTools/chrome-devtools-mcp) |
| **Playwright MCP** | Microsoft / Playwright | `global` | stdio, Streamable HTTP · 无需鉴权 | 浏览器自动化, 本地文件, 代码访问 | A | [Docs](https://playwright.dev/docs/getting-started-mcp) · [Repo](https://github.com/microsoft/playwright-mcp) |
| Apify MCP Server | Apify | `global` | Streamable HTTP, stdio · OAuth, Token | 浏览器自动化, 第三方应用 | A | [Docs](https://docs.apify.com/platform/integrations/mcp) · [Repo](https://github.com/apify/apify-mcp-server) |
| Bright Data MCP Server | Bright Data | `global` | Streamable HTTP, stdio · Token | 浏览器自动化 | A | [Docs](https://docs.brightdata.com/mcp-server/overview) · [Repo](https://github.com/brightdata/brightdata-mcp) |
| Browser Use MCP Server | Browser Use | `global` | stdio · API Key, 无需鉴权 | 浏览器自动化, 本地文件 | A | [Docs](https://docs.browser-use.com/integrations/mcp-server) · [Repo](https://github.com/browser-use/browser-use) |
| Browserbase MCP Server | Browserbase | `global` | Streamable HTTP, stdio · API Key | 浏览器自动化, 凭据/密钥 | A | [Docs](https://docs.browserbase.com/integrations/mcp/introduction) · [Repo](https://github.com/browserbase/mcp-server-browserbase) |
| Exa MCP Server | Exa | `global` | Streamable HTTP, stdio · 无需鉴权, OAuth, API Key | 只读 | A | [Docs](https://docs.exa.ai/reference/exa-mcp) · [Repo](https://github.com/exa-labs/exa-mcp-server) |
| Firecrawl MCP Server | Firecrawl | `global` | Streamable HTTP, stdio · 无需鉴权, OAuth, API Key | 浏览器自动化 | A | [Docs](https://docs.firecrawl.dev/mcp-server) · [Repo](https://github.com/firecrawl/firecrawl-mcp-server) |
| Tavily MCP Server | Tavily | `global` | Streamable HTTP, stdio · OAuth, API Key, 无需鉴权 | 只读 | A | [Docs](https://docs.tavily.com/documentation/mcp) · [Repo](https://github.com/tavily-ai/tavily-mcp) |

### 办公协作、项目管理、CRM 与设计 (31)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Airtable MCP Server** | Airtable | `global` | Streamable HTTP · OAuth, Token | 企业数据, 数据库, 写操作 | A | [Docs](https://airtable.com/developers/agents/mcp/getting-started) · [Repo](https://github.com/Airtable/skills) |
| **Atlassian Rovo MCP** | Atlassian | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://support.atlassian.com/rovo/docs/atlassian-remote-mcp-server/) |
| **Baidu Netdisk MCP** | Baidu / Baidu Netdisk | `mainland-china` | SSE, stdio · OAuth | 个人数据, 写操作 | A | [Docs](https://pan.baidu.com/apaastobui/developer#/developer/skill) · [Repo](https://github.com/baidu-netdisk/mcp) |
| **Canva MCP Server** | Canva | `global` | Streamable HTTP, stdio · OAuth | 企业数据, 写操作 | A | [Docs](https://www.canva.dev/docs/mcp/) |
| **DingTalk MCP** | Alibaba / DingTalk | `mainland-china` | Streamable HTTP, SSE, stdio · OAuth, Token | 企业数据, 写操作 | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Repo](https://github.com/open-dingtalk/dingtalk-mcp) |
| **Feishu / Lark OpenAPI MCP** | ByteDance / Lark | `mainland-china / international` | Streamable HTTP, stdio · OAuth, Token | 企业数据, 写操作 | A | [Docs](https://open.feishu.cn/document/mcp_open_tools/end-user-call-remote-mcp-server) · [Repo](https://github.com/larksuite/lark-openapi-mcp) |
| **Figma MCP Server** | Figma | `global` | Streamable HTTP · OAuth, 本地会话 | 企业数据, 写操作 | A | [Docs](https://developers.figma.com/docs/figma-mcp-server/) |
| **Google Workspace MCP Servers** | Google | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据, 写操作 | A | [Docs](https://developers.google.com/workspace/guides/configure-mcp-servers) |
| **HubSpot MCP Server** | HubSpot | `global` | Streamable HTTP, stdio · OAuth | 企业数据, 个人数据, 写操作 | A | [Docs](https://developers.hubspot.com/mcp) |
| **LINE Bot MCP Server** | LY Corporation / LINE | `global` | stdio · Token | 个人数据, 写操作 | A | [Docs](https://developers.line.biz/en/news/2025/04/14/line-bot-mcp-server/) · [Repo](https://github.com/line/line-bot-mcp-server) |
| **Linear MCP** | Linear | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | B | [Docs](https://linear.app/docs/mcp) |
| **Miro MCP Server** | Miro | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developers.miro.com/docs) · [Repo](https://github.com/miroapp/miro-ai) |
| **Notion MCP** | Notion | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developers.notion.com/docs/mcp) |
| **Slack MCP Server** | Slack | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://docs.slack.dev/ai/slack-mcp-server) |
| **Tencent Docs MCP** | Tencent | `mainland-china` | Streamable HTTP, SSE · OAuth | 企业数据, 写操作 | A | [Docs](https://docs.qq.com/open/auth/mcp.html) |
| **Tencent Meeting MCP** | Tencent / Tencent Meeting | `mainland-china` | Streamable HTTP, SSE · OAuth, Token | 企业数据, 个人数据, 写操作 | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Repo](https://github.com/tencentcloud/tencentmeeting-cli) |
| **WPS 365 Open Platform MCP** | Kingsoft Office / WPS | `mainland-china` | Streamable HTTP, SSE · OAuth | 企业数据, 写操作 | A | [Docs](https://open.wps.cn/) |
| **Zapier MCP** | Zapier | `global` | Streamable HTTP · OAuth, API Key | 第三方应用, 写操作 | A | [Docs](https://docs.zapier.com/mcp/home) |
| Asana MCP Server | Asana | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developers.asana.com/docs/mcp-server) |
| Attio MCP | Attio | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据, 写操作 | A | [Docs](https://docs.attio.com/) |
| Box Remote MCP Server | Box | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://developer.box.com/guides/box-mcp/remote/) |
| Clay MCP | Clay | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据, 第三方应用 | A | [Docs](https://docs.clay.com/) |
| Dropbox Remote MCP Server | Dropbox | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据 | A | [Docs](https://help.dropbox.com/integrations/connect-dropbox-mcp-server) |
| Framer MCP | Framer | `global` | Streamable HTTP · OAuth | 写操作, 部署发布 | A | [Docs](https://www.framer.com/mcp) |
| Granola MCP | Granola | `global` | Streamable HTTP · OAuth | 企业数据, 个人数据 | A | [Docs](https://www.granola.ai/mcp) |
| Intercom MCP Server | Intercom | `global` | Streamable HTTP · OAuth, Token | 企业数据, 个人数据 | A | [Docs](https://developers.intercom.com/docs/guides/mcp) |
| kintone & Cybozu MCP Servers | Cybozu | `global` | stdio, Streamable HTTP · API Key, 无需鉴权 | 企业数据, 写操作 | A | [Docs](https://cybozu.dev/) · [Repo](https://github.com/kintone/mcp-server) |
| Retool MCP Server | Retool | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://docs.retool.com/org-users/guides/mcp) |
| Tencent Lexiang MCP | Tencent / Lexiang | `mainland-china` | stdio · API Key | 企业数据 | B | [Repo](https://github.com/tencent-lexiang/lexiang-mcp-server) |
| Tencent RTC / Instant Messaging MCP | Tencent Cloud | `mainland-china / international` | stdio · API Key | 凭据/密钥, 代码访问 | A | [Docs](https://cloud.tencent.com/document/product/269/126983) · [Repo](https://github.com/Tencent-RTC/mcp) |
| Webflow MCP Server | Webflow | `global` | Streamable HTTP, stdio · OAuth, API Key | 写操作, 部署发布 | A | [Docs](https://developers.webflow.com/mcp) · [Repo](https://github.com/webflow/mcp-server) |

### 3D、游戏引擎与专业创作套件 (6)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Adobe Creativity & Enterprise MCP Servers** | Adobe | `global` | Streamable HTTP · OAuth | 企业数据, 写操作 | A | [Docs](https://experienceleague.adobe.com/en/docs/target/using/mcp/target-mcp) · [Repo](https://github.com/adobe/skills) |
| **Autodesk MCP Servers (Product Help & APS)** | Autodesk | `global` | Streamable HTTP, stdio · OAuth, 无需鉴权 | 企业数据, 只读 | A | [Docs](https://www.autodesk.com/company/autodesk-ai/mcp-servers) · [Repo](https://github.com/autodesk-platform-services/aps-mcp-server-python) |
| **Blender Lab MCP Server** | Blender Foundation | `global` | stdio · 本地会话 | 代码访问, 本地文件, 写操作 | A | [Docs](https://www.blender.org/lab/mcp-server/) · [Repo](https://projects.blender.org/lab/blender_mcp) |
| **Unity MCP Server** | Unity Technologies | `global` | stdio · 本地会话 | 代码访问, 本地文件, 写操作 | A | [Docs](https://docs.unity3d.com/Packages/com.unity.ai.assistant@2.4/manual/integration/unity-mcp-get-started.html) · [Repo](https://github.com/Unity-Technologies/skills) |
| **Unreal MCP (Unreal Engine & UEFN)** | Epic Games | `global` | Streamable HTTP, SSE · 本地会话 | 代码访问, 本地文件, 写操作 | A | [Docs](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-mcp-in-unreal-editor) |
| Runway MCP Servers (Creative & Dev) | Runway | `global` | Streamable HTTP · OAuth | 写操作 | A | [Docs](https://docs.dev.runwayml.com/guides/mcp) |

### 商业支付、金融科技、出行地图与垂直服务 (18)

| 名称 | 组织 | 服务范围 | 传输与鉴权 | 风险标签 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| **Adyen MCP Server** | Adyen | `global` | stdio · API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://docs.adyen.com/development-resources/mcp-server/) · [Repo](https://github.com/Adyen/adyen-mcp) |
| **Alipay / Alipay+ MCP** | Ant Group / Alipay | `mainland-china / international` | stdio · API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://opendocs.alipay.com/open/0h3irn) · [Repo](https://github.com/alipay/global-alipayplus-mcp) |
| **AMap MCP** | AutoNavi / AMap | `mainland-china` | Streamable HTTP, stdio · API Key | 只读, 个人数据 | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) |
| **Baidu Maps MCP** | Baidu Maps | `mainland-china` | Streamable HTTP, SSE, stdio · API Key | 只读, 个人数据 | A | [Docs](https://lbsyun.baidu.com/faq/api?title=mcpserver/base) · [Repo](https://github.com/baidu-maps/mcp) |
| **Coinbase CDP & x402 Payments MCP** | Coinbase | `global` | Streamable HTTP, stdio · OAuth, API Key | 支付交易, 财务数据, 凭据/密钥, 写操作 | A | [Docs](https://docs.cdp.coinbase.com/ai-agents/cdp-for-agents/cdp-mcp) · [Repo](https://github.com/coinbase/agents) |
| **DiDi MCP Service** | DiDi | `mainland-china` | Streamable HTTP · API Key | 支付交易, 个人数据, 现实世界操作 | A | [Docs](https://mcp.didichuxing.com/) |
| **PayPal MCP Server** | PayPal | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | 支付交易, 财务数据, 写操作 | A | [Docs](https://developer.paypal.com/ai-tools/mcp-server) · [Repo](https://github.com/paypal/agent-toolkit) |
| **Plaid MCP Server** | Plaid | `global` | Streamable HTTP, stdio · OAuth, API Key | 财务数据, 企业数据 | A | [Docs](https://plaid.com/docs/resources/mcp/) · [Repo](https://github.com/plaid/ai-coding-toolkit) |
| **Ramp MCP Server** | Ramp | `global` | Streamable HTTP · OAuth | 财务数据, 支付交易, 企业数据, 写操作 | A | [Docs](https://docs.ramp.com/developer-api/v1/ramp-mcp) · [Repo](https://github.com/ramp-public/skills) |
| **Shopify MCP Servers** | Shopify | `global` | Streamable HTTP, stdio · OAuth, Token | 支付交易, 个人数据, 写操作 | A | [Docs](https://shopify.dev/docs/apps/build/ai-toolkit) |
| **Square MCP Server** | Square (Block) | `global` | Streamable HTTP, SSE, stdio · OAuth, Token | 支付交易, 财务数据, 写操作 | A | [Docs](https://developer.squareup.com/docs/mcp) · [Repo](https://github.com/square/square-mcp-server) |
| **Stripe MCP** | Stripe | `global` | Streamable HTTP · OAuth, API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://docs.stripe.com/mcp) · [Repo](https://github.com/stripe/ai) |
| **WeChat Pay MCP** | Tencent / WeChat Pay | `mainland-china` | 待确认 · API Key | 支付交易, 财务数据, 写操作 | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) |
| freee Remote MCP Server | freee K.K. | `international` | Streamable HTTP, stdio · OAuth | 财务数据, 企业数据, 写操作 | A | [Repo](https://github.com/freee/freee-mcp/blob/main/README.md) · [Repo](https://github.com/freee/freee-mcp) |
| Kuaidi100 MCP | Kuaidi100 API | `mainland-china` | stdio, Streamable HTTP · API Key | 个人数据 | A | [Docs](https://docs.cloudbase.net/en/ai/mcp/develop/server-templates/cloudrun-mcp-kuaidi100) · [Repo](https://github.com/kuaidi100-api/kuaidi100-MCP) |
| Mercury MCP | Mercury | `global` | Streamable HTTP · OAuth | 财务数据, 支付交易 | A | [Docs](https://mercury.com/mcp) |
| Money Forward Cloud MCP Server | Money Forward, Inc. | `international` | Streamable HTTP · OAuth | 财务数据, 企业数据 | A | [Docs](https://developers.biz.moneyforward.com/mcp/) |
| Toss Payments & AppsInToss MCP | Toss (Viva Republica) | `international` | stdio · 无需鉴权, API Key | 只读, 代码访问 | A | [Docs](https://docs.tosspayments.com/guides/v2/get-started/llms-guide) · [Repo](https://github.com/toss/apps-in-toss-ax) |

## 官方 Agent Skills 与自定义生态

### 开放标准与分发枢纽 (4)

| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **Agent Skills Open Standard** | Agentic AI Foundation (Linux Foundation) | `global` | `SKILL.md` | A | [Spec](https://agentskills.io/) · [Repo](https://github.com/agentskills/agentskills) |
| **AGENTS.md Open Standard** | Agentic AI Foundation (Linux Foundation) | `global` | `AGENTS.md` | A | [Spec](https://agents.md/) · [Repo](https://github.com/agentsmd/agents.md) |
| **iFlytek Skills & SkillHub** | iFlytek | `mainland-china` | `SKILL.md`, 平台技能 | A | [Registry](https://github.com/iflytek/skillhub) · [Repo](https://github.com/iflytek/iFly-Skills) |
| **Vercel Agent Skills & skills.sh** | Vercel Labs | `global` | `SKILL.md` | A | [Directory](https://skills.sh/) · [Repo](https://github.com/vercel-labs/skills) |

### 前沿实验室、Neolabs 与 AI-for-AI 技能库 (28)

| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **ElevenLabs Agent Skills & Plugin** | ElevenLabs | `global` | `SKILL.md`, 插件 / 扩展, CLI + Skills | A | [Docs](https://elevenlabs.io/docs/eleven-api/resources/agent-tooling) · [Repo](https://github.com/elevenlabs/skills) |
| **Harmonic Aristotle Agent Skill** | Harmonic | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://aristotle.harmonic.fun/agent-setup.md) |
| **Hugging Face Skills** | Hugging Face | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://huggingface.co/docs/hub/agents-mcp) · [Repo](https://github.com/huggingface/skills) |
| **Kling AI Agent Skills** | Kuaishou / Kling AI | `mainland-china / international` | `SKILL.md`, 插件 / 扩展 | A | [Repo](https://github.com/klingai-tech/claude-plugin) · [Repo](https://github.com/klingai-tech/skills) |
| **LangChain & LangSmith Skills** | LangChain | `global` | `SKILL.md`, 插件 / 扩展, 基于 MCP 的技能 | A | [Docs](https://python.langchain.com/docs/concepts/mcp/) · [Repo](https://github.com/langchain-ai/langchain-skills) |
| **Modal Agent Skills (Modal Dojo)** | Modal Labs | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://modal.com/docs) · [Repo](https://github.com/modal-labs/modal-dojo) |
| **Parallel Web Systems Agent Skills** | Parallel Web Systems | `global` | `SKILL.md`, 插件 / 扩展, CLI + Skills | A | [Docs](https://docs.parallel.ai/) · [Repo](https://github.com/parallel-web/parallel-agent-skills) |
| **Pydantic AI & Logfire Skills** | Pydantic | `global` | `SKILL.md`, 插件 / 扩展, 基于 MCP 的技能 | A | [Docs](https://pydantic.dev/docs/logfire/guides/mcp-server) · [Repo](https://github.com/pydantic/skills) |
| **Thinking Machines Lab Tinker Skills** | Thinking Machines Lab | `global` | `SKILL.md`, 插件 / 扩展 | B | [Repo](https://github.com/thinking-machines-lab/tinker-cookbook) |
| **Weights & Biases Agent Skills** | Weights & Biases | `global` | `SKILL.md` | A | [Docs](https://docs.wandb.ai/) · [Repo](https://github.com/wandb/skills) |
| **World Labs Agent Skills** | World Labs | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://docs.atlas.worldlabs.ai/) · [Repo](https://github.com/worldlabsai/skills) |
| Apify Agent Skills | Apify | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://docs.apify.com/platform/integrations/mcp) · [Repo](https://github.com/apify/agent-skills) |
| AssemblyAI Agent Skill | AssemblyAI | `global` | `SKILL.md` | A | [Docs](https://www.assemblyai.com/docs/) · [Repo](https://github.com/AssemblyAI/assemblyai-skill) |
| Baseten Agent Skills | Baseten | `global` | `SKILL.md` | B | [Repo](https://github.com/basetenlabs/baseten-skills) |
| Braintrust Agent Skills | Braintrust | `global` | `SKILL.md` | A | [Docs](https://www.braintrust.dev/docs) · [Repo](https://github.com/braintrustdata/braintrust-skills) |
| Bright Data Agent Skills | Bright Data | `global` | `SKILL.md` | A | [Docs](https://docs.brightdata.com/mcp-server/overview) · [Repo](https://github.com/brightdata/skills) |
| Browser Use Harness Skills | Browser Use | `global` | `SKILL.md` | A | [Docs](https://docs.browser-use.com/integrations/mcp-server) · [Repo](https://github.com/browser-use/browser-harness) |
| Cartesia Agent Skills | Cartesia | `global` | `SKILL.md` | A | [Docs](https://docs.cartesia.ai/) · [Repo](https://github.com/cartesia-ai/skills) |
| Daytona Agent Skills | Daytona | `global` | `SKILL.md` | B | [Docs](https://www.daytona.io/docs/en/agent-skills) |
| Deepgram Agent Skills | Deepgram | `global` | `SKILL.md` | A | [Docs](https://developers.deepgram.com/) · [Repo](https://github.com/deepgram/skills) |
| Exa Agent Skills | Exa | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://docs.exa.ai/reference/exa-mcp) · [Repo](https://github.com/exa-labs/exa-mcp-server) |
| Fal.ai Agent Skills | Fal.ai | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://fal.ai/docs) · [Repo](https://github.com/fal-ai-community/skills) |
| Firecrawl Agent Skills | Firecrawl | `global` | `SKILL.md`, CLI + Skills, 基于 MCP 的技能 | A | [Docs](https://docs.firecrawl.dev/mcp-server) · [Repo](https://github.com/firecrawl/skills) |
| Langfuse Agent Skills | Langfuse | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://langfuse.com/docs/api-and-data-platform/features/mcp-server) · [Repo](https://github.com/langfuse/skills) |
| Letta Agent Skills | Letta | `global` | `SKILL.md` | A | [Docs](https://docs.letta.com/v1-sdk/tools/mcp-tools) · [Repo](https://github.com/letta-ai/skills) |
| Mastra Agent Skills | Mastra | `global` | `SKILL.md`, 平台技能 | A | [Docs](https://mastra.ai/docs/connections/mcp) · [Repo](https://github.com/mastra-ai/skills) |
| StepFun StepAudio Skills | StepFun | `global` | `SKILL.md` | B | [Repo](https://github.com/stepfun-ai/StepAudio-Skills) |
| Tavily Agent Skills | Tavily | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://docs.tavily.com/documentation/mcp) · [Repo](https://github.com/tavily-ai/skills) |

### Agent 宿主、IDE 与 CLI 平台（Skills / 插件 / 规则） (36)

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
| **Factory Droid Skills & Plugins** | Factory | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.factory.ai/cli/configuration/skills) |
| **Gemini CLI Skills, Extensions & Context** | Google | `global` | `SKILL.md`, `GEMINI.md`, 插件 / 扩展 | A | [Docs](https://geminicli.com/docs/cli/skills) · [Repo](https://github.com/google-gemini/gemini-cli) |
| **GitHub Copilot & VS Code Agent Skills** | GitHub / Microsoft | `global` | `SKILL.md`, `AGENTS.md`, Copilot 指令文件, 提示词 / 工作流 | A | [Docs](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) · [Repo](https://github.com/github/awesome-copilot) |
| **Google Antigravity Skills & Plugins** | Google | `global` | `SKILL.md`, 插件 / 扩展, IDE / Agent 规则, 检查 / Hooks | A | [Docs](https://antigravity.google/docs/skills) |
| **Goose Skills & Recipes** | Agentic AI Foundation (orig. Block) | `global` | `SKILL.md`, 提示词 / 工作流, 基于 MCP 的技能 | A | [Docs](https://goose-docs.ai/docs/guides/context-engineering/using-skills) · [Repo](https://github.com/aaif-goose/goose) |
| **Huawei Cloud AgentArts Skills** | Huawei Cloud | `mainland-china` | `SKILL.md`, 平台技能 | B | [Docs](https://www.huaweicloud.com/product/agentarts.html) |
| **JetBrains Junie & AI Assistant Skills** | JetBrains | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则 | A | [Docs](https://www.jetbrains.com/help/junie/agent-skills.html) |
| **Manus Skills** | Manus | `global` | `SKILL.md`, 平台技能, 技能包下载 | A | [Docs](https://manus.im/docs/features/skills) |
| **Mistral Vibe Skills & Plugins** | Mistral AI | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.mistral.ai/vibe/code/cli/skills/) · [Repo](https://github.com/mistralai/mistral-vibe) |
| **Moonshot AI / Kimi Code Skills** | Moonshot AI | `mainland-china / international` | `SKILL.md`, `AGENTS.md` | A | [Docs](https://www.kimi.com/code/docs) · [Repo](https://github.com/MoonshotAI/kimi-code) |
| **Nous Research Hermes Agent Skills** | Nous Research | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://hermes-agent.nousresearch.com/) · [Repo](https://github.com/NousResearch/hermes-agent) |
| **OpenAI Codex Skills & Plugins** | OpenAI | `global` | `SKILL.md`, `AGENTS.md`, 插件 / 扩展 | A | [Docs](https://developers.openai.com/codex/skills) · [Repo](https://github.com/openai/skills) |
| **OpenCode Skills & Plugins** | Anomaly (OpenCode) | `global` | `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, 插件 / 扩展 | A | [Docs](https://opencode.ai/docs/skills) · [Repo](https://github.com/anomalyco/opencode) |
| **OpenHands Agent Skills** | OpenHands | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则 | A | [Docs](https://docs.openhands.dev/overview/skills) · [Repo](https://github.com/OpenHands/extensions) |
| **Poolside Agent CLI Skills** | Poolside | `global` | `SKILL.md` | A | [Docs](https://docs.poolside.ai/configure/skills) |
| **Prime Intellect Agent Skills** | Prime Intellect | `global` | `SKILL.md`, 基于 MCP 的技能 | B | [Repo](https://github.com/PrimeIntellect-ai/prime-agent) |
| **Qoder Skills & Plugins** | Alibaba / Qoder | `mainland-china / international` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.qoder.com/extensions/skills) |
| **Qwen Code Skills** | Alibaba / Qwen | `global` | `SKILL.md`, IDE / Agent 规则 | A | [Docs](https://qwenlm.github.io/qwen-code-docs) · [Repo](https://github.com/QwenLM/qwen-code) |
| **TRAE Skills & Rules** | ByteDance / TRAE | `mainland-china / international` | `SKILL.md`, IDE / Agent 规则 | A | [Docs](https://docs.trae.ai/ide/skills) |
| **Windsurf Cascade Skills & Rules** | Windsurf | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则, 提示词 / 工作流 | A | [Docs](https://docs.windsurf.com/windsurf/cascade/skills) |
| **xAI Grok Build Skills & Plugins** | xAI | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.x.ai/build/overview) · [Repo](https://github.com/xai-org/grok-build) |
| Augment Code Agent Skills | Augment Code | `global` | `SKILL.md` | A | [Docs](https://docs.augmentcode.com/cli/skills) |
| Continue Rules, Prompts & Checks | Continue | `global` | IDE / Agent 规则, 提示词 / 工作流, 检查 / Hooks | A | [Docs](https://docs.continue.dev/customize/rules) |
| Roo Code Skills & Custom Modes | Roo Code | `global` | `SKILL.md`, IDE / Agent 规则, 提示词 / 工作流 | A | [Docs](https://docs.roocode.com/features/skills) · [Repo](https://github.com/RooVetGit/Roo-Code) |
| Sourcegraph Amp Skills & AGENTS.md | Sourcegraph (Amp) | `global` | `SKILL.md`, `AGENTS.md`, 基于 MCP 的技能 | B | [Docs](https://ampcode.com/manual) |
| Warp Agent Skills & Rules | Warp | `global` | `SKILL.md`, `AGENTS.md`, IDE / Agent 规则 | A | [Docs](https://docs.warp.dev/agents/capabilities/skills) · [Repo](https://github.com/warpdotdev/oz-skills) |
| Zed Agent Skills & Instructions | Zed Industries | `global` | `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, IDE / Agent 规则 | A | [Docs](https://zed.dev/docs/ai/skills) |

### 官方第一方服务与平台技能库 (50)

| 名称 | 组织 | 服务范围 | 技能形态 | 证据 | 链接 |
| --- | --- | --- | --- | --- | --- |
| **Adobe Official Agent Skills** | Adobe | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://experienceleague.adobe.com/en/docs/target/using/mcp/target-mcp) · [Repo](https://github.com/adobe/skills) |
| **Airtable Agent Skills** | Airtable | `global` | `SKILL.md`, 插件 / 扩展, 基于 MCP 的技能 | A | [Docs](https://airtable.com/developers/agents/mcp/getting-started) · [Repo](https://github.com/Airtable/skills) |
| **AMap Agent Skills** | AutoNavi / AMap | `mainland-china` | `SKILL.md` | A | [Docs](https://lbs.amap.com/api/mcp-server/summary) · [Repo](https://github.com/AMap-Web/amap-skills) |
| **Amplitude Builder Skills** | Amplitude | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://amplitude.com/docs/amplitude-ai/amplitude-mcp) · [Repo](https://github.com/amplitude/builder-skills) |
| **Auth0 Agent Skills** | Auth0 (Okta) | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://auth0.com/docs) · [Repo](https://github.com/auth0/agent-skills) |
| **Baidu Netdisk Skills** | Baidu / Baidu Netdisk | `mainland-china` | `SKILL.md` | A | [Docs](https://pan.baidu.com/apaastobui/developer#/developer/skill) · [Repo](https://github.com/baidu-netdisk/bdpan-storage) |
| **ClickHouse Agent Skills** | ClickHouse | `global` | `SKILL.md` | A | [Docs](https://clickhouse.com/docs/use-cases/AI/MCP) · [Repo](https://github.com/ClickHouse/agent-skills) |
| **Cloudflare Agent Skills** | Cloudflare | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://developers.cloudflare.com/agents/skills/) · [Repo](https://github.com/cloudflare/skills) |
| **Coinbase Agent Skills** | Coinbase | `global` | `SKILL.md`, CLI + Skills, 基于 MCP 的技能 | A | [Docs](https://docs.cdp.coinbase.com/ai-agents/cdp-for-agents/cdp-mcp) · [Repo](https://github.com/coinbase/agents) |
| **dbt Agent Skills** | dbt Labs | `global` | `SKILL.md` | A | [Docs](https://docs.getdbt.com/docs/dbt-ai/about-mcp) · [Repo](https://github.com/dbt-labs/dbt-agent-skills) |
| **DiDi Skills** | DiDi | `mainland-china` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://mcp.didichuxing.com/claw) |
| **DingTalk Workspace CLI & Skills** | Alibaba / DingTalk | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://open.dingtalk.com/document/ai-dev/dingtalk-server-api-mcp-overview) · [Repo](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli) |
| **Feishu / Lark CLI & Agent Skills** | ByteDance / Lark | `mainland-china / international` | `SKILL.md`, CLI + Skills | A | [Docs](https://open.feishu.cn/document/no_class/mcp-archive/feishu-cli-installation-guide.md) · [Repo](https://github.com/larksuite/cli) |
| **Figma Agent Skills** | Figma | `global` | `SKILL.md`, 基于 MCP 的技能 | A | [Docs](https://developers.figma.com/docs/figma-mcp-server/create-skills/) · [Repo](https://github.com/figma/mcp-server-guide) |
| **Fivetran Agent Skills** | Fivetran | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://fivetran.com/docs/mcp-server/) · [Repo](https://github.com/fivetran/skills) |
| **GitLab Agent Skills** | GitLab | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://docs.gitlab.com/user/duo_agent_platform/customize/agent_skills/) · [Repo](https://gitlab.com/gitlab-org/ai/skills) |
| **LaunchDarkly Agent Skills** | LaunchDarkly | `global` | `SKILL.md` | A | [Docs](https://launchdarkly.com/docs) · [Repo](https://github.com/launchdarkly/ai-tooling) |
| **MiniMax Skills** | MiniMax | `mainland-china / international` | `SKILL.md`, CLI + Skills | A | [Docs](https://www.minimax.io/) · [Repo](https://github.com/MiniMax-AI/skills) |
| **Miro AI Skills** | Miro | `global` | `SKILL.md`, 插件 / 扩展, 基于 MCP 的技能 | A | [Docs](https://developers.miro.com/docs) · [Repo](https://github.com/miroapp/miro-ai) |
| **ModelScope Skills** | ModelScope (Alibaba) | `mainland-china / international` | `SKILL.md` | A | [Marketplace](https://modelscope.cn/mcp) · [Repo](https://github.com/modelscope/modelscope-skills) |
| **Notion Agent Skills & Plugins** | Notion | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://developers.notion.com/docs/mcp) · [Repo](https://github.com/makenotion/skills) |
| **Pinecone Agent Skills** | Pinecone | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.pinecone.io/guides/operations/mcp-server) · [Repo](https://github.com/pinecone-io/skills) |
| **Ramp Agent Skills** | Ramp | `global` | `SKILL.md` | A | [Docs](https://docs.ramp.com/developer-api/v1/ramp-mcp) · [Repo](https://github.com/ramp-public/skills) |
| **Salesforce Agentforce Skills** | Salesforce | `global` | 平台技能 | A | [Docs](https://developer.salesforce.com/blogs/2026/05/intent-driven-tool-selection-using-abilities-in-agentforce-vibes) |
| **Stripe Agent Skills** | Stripe | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.stripe.com/agents) · [Repo](https://github.com/stripe/ai) |
| **Supabase Agent Skills** | Supabase | `global` | `SKILL.md` | A | [Docs](https://supabase.com/docs/guides/ai-tools/ai-skills) · [Repo](https://github.com/supabase/agent-skills) |
| **Tencent CloudBase Skills** | Tencent Cloud / CloudBase | `mainland-china` | `SKILL.md` | A | [Docs](https://docs.cloudbase.net/ai/skill) · [Repo](https://github.com/TencentCloudBase/cloudbase-skills) |
| **Tencent Meeting AI Skills** | Tencent / Tencent Meeting | `mainland-china` | `SKILL.md`, CLI + Skills, 基于 MCP 的技能 | A | [Docs](https://meeting.tencent.com/ai-skill/) · [Repo](https://github.com/tencentcloud/tencentmeeting-cli) |
| **Unity Official Agent Skills** | Unity Technologies | `global` | `SKILL.md`, CLI + Skills, 提示词 / 工作流 | A | [Docs](https://docs.unity3d.com/Packages/com.unity.ai.assistant@2.4/manual/integration/unity-mcp-get-started.html) · [Repo](https://github.com/Unity-Technologies/skills) |
| **WeChat Mini Program DevTools & AI Mode Skills** | Tencent / WeChat | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools-skills.html) · [Repo](https://github.com/wechat-miniprogram/ai-mode-skills) |
| **WeChat Pay Skills** | Tencent / WeChat Pay | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://yuanqi.tencent.com/guide/wechat-pay-mcp-plugin) · [Repo](https://github.com/wechatpay-apiv3/wechatpay-skills) |
| **WeChat Read Skill** | Tencent / WeChat Read | `mainland-china` | `SKILL.md`, 技能包下载 | A | [Docs](https://weread.qq.com/r/weread-skills) · [Repo](https://github.com/Tencent/WeChatReading) |
| **WeCom CLI & Agent Skills** | Tencent / WeCom | `mainland-china` | `SKILL.md`, CLI + Skills | A | [Docs](https://github.com/WecomTeam/wecom-cli/blob/main/docs/skills.md) · [Repo](https://github.com/WecomTeam/wecom-cli) |
| **Zhipu / Z.ai GLM Skills** | Zhipu AI / Z.ai | `mainland-china / international` | `SKILL.md` | A | [Docs](https://docs.bigmodel.cn/cn/coding-plan/mcp/vision-mcp-server) · [Repo](https://github.com/zai-org/GLM-skills) |
| Buildkite Agent Skills | Buildkite | `global` | `SKILL.md` | A | [Docs](https://buildkite.com/docs/apis/mcp-server) · [Repo](https://github.com/buildkite/skills) |
| Clerk Agent Skills | Clerk | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://clerk.com/docs) · [Repo](https://github.com/clerk/skills) |
| Convex Agent Skills | Convex | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://docs.convex.dev/ai/convex-mcp-server) · [Repo](https://github.com/convex/agent-skills) |
| Fly.io Agent Skills | Fly.io | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://fly.io/docs/model-context-protocol/) · [Repo](https://github.com/superfly/skills) |
| freee API Agent Skill | freee K.K. | `international` | `SKILL.md`, 基于 MCP 的技能 | A | [Repo](https://github.com/freee/freee-mcp/blob/main/README.md) · [Repo](https://github.com/freee/freee-mcp) |
| Inngest Agent Skills & Plugin | Inngest | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://www.inngest.com/docs/ai-dev-tools/mcp) · [Repo](https://github.com/inngest/inngest-skills) |
| Meituan Paotui Skill | Meituan | `mainland-china` | `SKILL.md` | B | [Repo](https://github.com/meituan/MT-Paotui-For-Client) |
| Mixpanel AI Plugins & Skills | Mixpanel | `global` | `SKILL.md`, 插件 / 扩展, 基于 MCP 的技能 | A | [Docs](https://docs.mixpanel.com/docs/mcp) · [Repo](https://github.com/mixpanel/ai-plugins) |
| PlanetScale Agent Skills | PlanetScale | `global` | `SKILL.md` | A | [Docs](https://planetscale.com/docs/connect/mcp) · [Repo](https://github.com/planetscale/skills) |
| Railway Agent Skills | Railway | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://docs.railway.com/reference/mcp-server) · [Repo](https://github.com/railwayapp/railway-skills) |
| Resend Agent Skills | Resend | `global` | `SKILL.md`, 插件 / 扩展 | A | [Docs](https://resend.com/docs/mcp-server) · [Repo](https://github.com/resend/resend-skills) |
| Semgrep Security Skills | Semgrep | `global` | `SKILL.md`, 检查 / Hooks | A | [Docs](https://semgrep.dev/docs/) · [Repo](https://github.com/semgrep/skills) |
| Sentry Agent Skills | Sentry | `global` | `SKILL.md` | B | [Docs](https://docs.sentry.io/platforms/javascript/guides/cloudflare/tracing/instrumentation/ai-agents-module/) |
| Trigger.dev Agent Skills | Trigger.dev | `global` | `SKILL.md` | A | [Docs](https://trigger.dev/docs) · [Repo](https://github.com/triggerdotdev/skills) |
| Turso Agent Skills | Turso | `global` | `SKILL.md` | A | [Docs](https://docs.turso.tech/integrations/mcp) · [Repo](https://github.com/tursodatabase/agent-skills) |
| WorkOS Agent Skills | WorkOS | `global` | `SKILL.md`, CLI + Skills | A | [Docs](https://workos.com/docs) · [Repo](https://github.com/workos/skills) |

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
| **JD / Taobao / Tmall / Cainiao** | 电商平台 | 未见官方 | 未确认 | 暂未发现 | Cookie/爬虫风控, 支付交易, 个人数据 | X | [参考](https://github.com/jd-opensource/jd-aipay-skill) |

## 国内版 / 海外版域名对照表

<details>
<summary>展开查看国内版与海外版已核验域名对照（共 14 个平台）</summary>

| 平台 / 条目 | 中国大陆版 | 海外版 |
| --- | --- | --- |
| Alibaba / Qoder | Qoder China (ex-Tongyi Lingma) (`docs.qoder.cn`) | Qoder International (`docs.qoder.com`) |
| Alibaba Cloud | Alibaba Cloud China (`help.aliyun.com`, `dashscope.aliyuncs.com`) | Alibaba Cloud International (`alibabacloud.com`, `ap-southeast-1.maas.aliyuncs.com`) |
| Ant Group / Alipay | Alipay Mainland China (`opendocs.alipay.com`, `open.alipay.com`) | Alipay+ Global (`docs.alipayplus.com`) |
| ByteDance / Coze | Coze China / TRAE Lite (`coze.cn`, `space.coze.cn`, `lite.trae.cn`) | Coze International (`coze.com`) |
| ByteDance / Lark | Feishu (`open.feishu.cn`, `accounts.feishu.cn`) | Lark (`open.larksuite.com`, `accounts.larksuite.com`) |
| ByteDance / TRAE | TRAE China (`trae.cn`, `docs.trae.cn`) | TRAE International (`trae.ai`, `docs.trae.ai`) |
| Kuaishou / Kling AI | Kling AI Mainland China (`klingai.com`) | Kling AI Global (`kling.ai`) |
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
<summary>展开查看待核实与持续观察目标（共 11 条）</summary>

| 名称 | 组织 | 服务范围 | 观察目标 | 状态 | 说明 | 核验日期 |
| --- | --- | --- | --- | --- | --- | --- |
| DeepSeek Official API MCP Server | DeepSeek | `global` | `mcp-server` | `partial` | DeepSeek officially released `deepseek-ai/deepseek-harness` (MCP client + SKILL.md), but still has no official first-party MCP server exposing the DeepSeek API; all `deepseek-mcp-server` packages remain third-party. | 2026-12-17 |
| Discord Official MCP Server | Discord | `global` | `mcp-server` | `unverified` | Numerous community Discord MCP servers exist, but no first-party official Discord MCP documentation or hosted endpoint has been confirmed. | 2026-12-17 |
| X (Twitter) Official MCP Server | X Corp | `global` | `mcp-server` | `unverified` | Third-party X API MCP wrappers are common; monitoring developer.x.com for an official first-party MCP server. | 2026-12-17 |
| Apple Developer / Xcode Official MCP | Apple | `global` | `both` | `monitoring` | Monitoring Apple Developer documentation for official first-party MCP server or Agent Skills support beyond community Xcode bridges. | 2026-12-17 |
| Safe Superintelligence (SSI) | Safe Superintelligence | `global` | `both` | `monitoring` | Frontier AGI neolab; no public developer API, official MCP server, or Agent Skills surface yet. | 2026-12-17 |
| Periodic Labs | Periodic Labs | `global` | `both` | `monitoring` | Frontier AI-for-science neolab; monitoring for public developer tools, official MCP servers, or Agent Skills. | 2026-12-17 |
| Physical Intelligence (pi) | Physical Intelligence | `global` | `both` | `monitoring` | Foundational robotics VLA neolab (`openpi`); no official MCP server or Agent Skills confirmed yet. | 2026-12-17 |
| Magic | Magic | `global` | `both` | `monitoring` | Long-context coding foundation model neolab; no confirmed public official MCP server or SKILL.md docs yet. | 2026-12-17 |
| Sakana AI | Sakana AI | `global` | `both` | `unverified` | Frontier Tokyo AI neolab (The AI Scientist, Sakana Fugu); visible MCP packages remain community wrappers with no confirmed official first-party MCP server or public skills repo. | 2026-12-17 |
| Cohere Official API MCP Server | Cohere | `global` | `both` | `partial` | Enterprise platform North consumes MCP servers and offers `cohere-ai/north-mcp-python-sdk`, but no official first-party Cohere API MCP server or public developer skills library is confirmed yet. | 2026-12-17 |
| Godot Engine Official MCP Server | Godot Foundation | `global` | `mcp-server` | `unverified` | Unlike Unreal Engine, Unity, and Blender Lab, Godot MCP plugins in the Asset Library remain third-party community projects with no first-party Godot Foundation server yet. | 2026-12-17 |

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
