# API 请求组装台 · API request playground

将多轮对话转为 Chat Completions 或 Responses 请求，检查角色、顺序和流式设置。

[打开工具](https://modb-api.github.io/ai-api-playground/) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-playground&utm_content=readme)

## 示例

默认对话包含三条消息。切换到 Responses 后，三条消息进入 input，系统要求单独进入 instructions。

## 使用方法

每行只拆分第一个冒号，正文可包含 URL。末行必须是 user；不要把系统要求写进聊天记录。生成的 JSON 可复制到自己的开发环境。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。仅生成示例，外部执行 API 请求可能计费。

## 配套资源

[模型指南](https://modb-api.github.io/ai-model-guide/) · [GPT 兼容接口：Chat Completions 与 Responses 怎么迁移？](https://modb-api.github.io/ai-model-guide/guide-gpt-protocols.html) · [gpt-6.2-sol](https://modb-api.github.io/ai-model-guide/gpt-6.2-sol.html) · [gpt-6.3-astra](https://modb-api.github.io/ai-model-guide/gpt-6.3-astra.html) · [SSE 流式响应解析器 · LLM Stream Viewer](https://modb-api.github.io/llm-sse-viewer/) · [多语言 API 代码生成器](https://modb-api.github.io/ai-api-code-generator/)
