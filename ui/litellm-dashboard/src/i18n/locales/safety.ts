// Guardrails / Policies / MCP Servers / Tools / Vector Stores translations.
// English source string -> Chinese.
export const safety: Record<string, string> = {
  // Common shared labels
  Name: "名称",
  Description: "描述",
  Provider: "提供商",
  Mode: "模式",
  Type: "类型",
  Status: "状态",
  Actions: "操作",
  ID: "ID",
  URL: "URL",
  "Created At": "创建时间",
  "Updated At": "更新时间",
  "Loading...": "加载中...",
  Cancel: "取消",
  Delete: "删除",
  "Deleting...": "删除中...",
  Yes: "是",
  No: "否",
  Team: "团队",
  Personal: "个人",
  "This action cannot be undone.": "此操作无法撤销。",
  "Missing required authentication parameters.": "缺少必需的身份验证参数。",

  // Guardrail table
  "Guardrail ID": "护栏 ID",
  "Default On": "默认开启",
  "Default Off": "默认关闭",
  "Config guardrail cannot be deleted on the dashboard. Please delete it from the config file.":
    "配置文件中定义的护栏无法在管理后台删除。请从配置文件中删除。",
  "Delete guardrail": "删除护栏",
  "No guardrails found": "未找到护栏",

  // Guardrail garden
  "Search guardrails": "搜索护栏",
  "LiteLLM Content Filter": "LiteLLM 内容过滤器",
  "Show less": "收起",
  "Show all": "显示全部",
  "Built-in guardrails powered by LiteLLM. Zero latency, no external dependencies, no additional cost.":
    "由 LiteLLM 提供的内置护栏。零延迟、无外部依赖、无额外成本。",
  "Partner Guardrails": "合作伙伴护栏",
  "Third-party guardrail integrations from leading AI security providers.":
    "来自领先 AI 安全提供商的第三方护栏集成。",

  // Guardrails panel
  "Guardrail Garden": "护栏花园",
  Guardrails: "护栏",
  "Add Provider Guardrail": "添加提供商护栏",
  "Create Custom Code Guardrail": "创建自定义代码护栏",
  "Add New Guardrail": "添加新护栏",
  "Test Playground": "测试运行场",
  "Submitted Guardrails": "已提交的护栏",
  "Delete Guardrail": "删除护栏",
  "Are you sure you want to delete guardrail:": "确定要删除护栏：",
  "Guardrail Information": "护栏信息",

  // Policy table
  "Inherits From": "继承自",
  "Guardrails (Add)": "护栏（添加）",
  "Guardrails (Remove)": "护栏（移除）",
  "Model Condition": "模型条件",
  Multiple: "多个",
  "Edit policy": "编辑策略",
  "Delete policy": "删除策略",
  "No policies found": "未找到策略",

  // Policies panel
  Templates: "模板",
  Policies: "策略",
  Attachments: "附加规则",
  "Policy Simulator": "策略模拟器",
  "About Policies": "关于策略",
  "Use policies to group guardrails and control which ones run for specific teams, keys, or models.":
    "使用策略对护栏进行分组，并控制哪些护栏针对特定团队、密钥或模型运行。",
  "Why use policies?": "为什么使用策略？",
  "Enable/disable specific guardrails for teams, keys, or models":
    "为团队、密钥或模型启用/禁用特定护栏",
  "Group guardrails into a single policy": "将多个护栏归入单个策略",
  "Inherit from existing policies and override what you need":
    "继承现有策略并按需覆盖",
  "Learn more in the documentation →": "在文档中了解更多 →",
  "Add New Policy": "添加新策略",
  "Delete Policy": "删除策略",
  "Are you sure you want to delete policy:": "确定要删除策略：",
  "Policy Information": "策略信息",
  "About Policy Attachments": "关于策略附加规则",
  "Policy attachments control where your policies apply. Policies don't do anything until you attach them to specific teams, keys, models, tags, or globally.":
    "策略附加规则控制策略的应用范围。在将策略附加到特定团队、密钥、模型、标签或全局之前，策略不会生效。",
  "Attachment Scopes:": "附加范围：",
  "Learn more about attachments →": "了解更多关于附加规则 →",
  "Enterprise Feature Notice": "企业版功能提示",
  "Parts of policy attachments will be on LiteLLM Enterprise in subsequent releases.":
    "策略附加规则的部分功能将在后续版本中纳入 LiteLLM 企业版。",
  "Add New Attachment": "添加新附加规则",
  "Delete Attachment": "删除附加规则",
  "Are you sure you want to delete this attachment? This action cannot be undone.":
    "确定要删除此附加规则吗？此操作无法撤销。",
  "Attachment Information": "附加规则信息",
  "Attachment ID": "附加规则 ID",
  Policy: "策略",
  Scope: "范围",

  // MCP servers panel
  "Deleted MCP Server successfully": "已成功删除 MCP 服务器",
  "Delete MCP Server?": "删除 MCP 服务器？",
  "This action is permanent and cannot be undone. All associated configurations will be removed.":
    "此操作不可逆且无法撤销。所有相关配置都将被移除。",
  "MCP Servers": "MCP 服务器",
  "Configure and manage your MCP servers": "配置和管理您的 MCP 服务器",
  "Add New MCP Server": "添加新 MCP 服务器",
  "Submit MCP Server": "提交 MCP 服务器",
  "All Servers": "全部服务器",
  Toolsets: "工具集",
  Connect: "连接",
  "Semantic Filter": "语义过滤",
  "Network Settings": "网络设置",
  "Submitted MCPs": "已提交的 MCP",
  "All Available Servers": "全部可用服务器",
  "Access Group": "访问组",
  "An MCP Access Group is a set of users or teams that have permission to access specific MCP servers. Use access groups to control and organize who can connect to which servers.":
    "MCP 访问组是一组有权访问特定 MCP 服务器的用户或团队。使用访问组来控制和组织谁可以连接到哪些服务器。",
  "All Access Groups": "全部访问组",
  "No MCP servers configured. Click '+ Add New MCP Server' to get started.":
    "尚未配置 MCP 服务器。点击“+ 添加新 MCP 服务器”开始。",
  "Loading MCP servers...": "正在加载 MCP 服务器...",

  // MCP server columns (health badge)
  Checking: "检查中",
  "Health Status:": "健康状态：",
  "Last Check:": "上次检查：",
  "Error:": "错误：",
  "No health check data available": "无可用的健康检查数据",
  "Click to recheck": "点击重新检查",
  Recheck: "重新检查",

  // Search tools
  "Deleted search tool successfully": "已成功删除搜索工具",
  "Failed to delete search tool": "删除搜索工具失败",
  "Search tool updated successfully": "已成功更新搜索工具",
  "Failed to update search tool": "更新搜索工具失败",
  "Search Tool Name": "搜索工具名称",
  "Please enter a search tool name": "请输入搜索工具名称",
  "Search Provider": "搜索提供商",
  "Please select a search provider": "请选择搜索提供商",
  "Select a search provider": "选择搜索提供商",
  "API Key": "API 密钥",
  "API key for the search provider": "搜索提供商的 API 密钥",
  "Enter API key": "输入 API 密钥",
  "Description of this search tool": "此搜索工具的描述",
  "No search tools configured": "尚未配置搜索工具",
  "Delete Search Tool": "删除搜索工具",
  "Are you sure you want to delete this search tool? This action cannot be undone.":
    "确定要删除此搜索工具吗？此操作无法撤销。",
  "Search Tool Information": "搜索工具信息",
  "Edit Search Tool": "编辑搜索工具",
  "Search Tools": "搜索工具",
  "Configure and manage your search providers": "配置和管理您的搜索提供商",
  "Add New Search Tool": "添加新搜索工具",

  // Vector stores
  "Vector store deleted successfully": "已成功删除向量库",
  "Vector Store Management": "向量库管理",
  "Last Refreshed:": "上次刷新：",
  "You can use vector stores to store and retrieve LLM embeddings.":
    "您可以使用向量库来存储和检索 LLM 嵌入向量。",
  "Create Vector Store": "创建向量库",
  "Manage Vector Stores": "管理向量库",
  "Test Vector Store": "测试向量库",
  "Add Vector Store": "添加向量库",
  "Delete Vector Store": "删除向量库",
  "Are you sure you want to delete this vector store? This action cannot be undone.":
    "确定要删除此向量库吗？此操作无法撤销。",
  "Vector Store Information": "向量库信息",
  "Vector Store ID": "向量库 ID",
  Files: "文件",
  "1 file": "1 个文件",
  files: "个文件",
  "Edit vector store": "编辑向量库",
  "Delete vector store": "删除向量库",
  "No vector stores found": "未找到向量库",

  // Create search tool
  "Search tool created successfully": "已成功创建搜索工具",
  "Error creating search tool: ": "创建搜索工具出错：",
  "Please fill in Search Provider and API Key before testing":
    "测试前请填写搜索提供商和 API 密钥",
  "A unique name to identify this search tool configuration (e.g., 'perplexity-search', 'tavily-news-search').":
    "用于标识此搜索工具配置的唯一名称（例如 'perplexity-search'、'tavily-news-search'）。",
  "Name can only contain letters, numbers, hyphens, and underscores":
    "名称只能包含字母、数字、连字符和下划线",
  "Select the search provider you want to use. Each provider has different capabilities and pricing.":
    "选择您要使用的搜索提供商。每个提供商具有不同的能力和定价。",
  "The API key for authenticating with the search provider. This will be securely stored.":
    "用于向搜索提供商进行身份验证的 API 密钥。该密钥将被安全存储。",
  "Please enter an API key": "请输入 API 密钥",
  "Enter your API key": "输入您的 API 密钥",
  "Description (Optional)": "描述（可选）",
  "Brief description of this search tool's purpose": "简要描述此搜索工具的用途",
  "Get help on our github": "在我们的 GitHub 上获取帮助",
  "Need Help?": "需要帮助？",
  "Test Connection": "测试连接",
  "Add Search Tool": "添加搜索工具",
  "Connection Test Results": "连接测试结果",
  Close: "关闭",

  // Guardrails monitor overview
  Guardrail: "护栏",
  Requests: "请求数",
  "Fail Rate": "失败率",
  "Avg. latency added": "平均增加延迟",
  "Guardrails Monitor": "护栏监控",
  "Monitor guardrail performance across all requests": "监控所有请求的护栏性能",
  "Coming soon": "即将推出",
  "Export Data": "导出数据",
  "Total Evaluations": "评估总数",
  "Blocked Requests": "被拦截的请求",
  "Pass Rate": "通过率",
  "Active Guardrails": "活跃护栏",
  "Failed to load data. Try again.": "加载数据失败。请重试。",
  "Guardrail Performance": "护栏性能",
  "Click a guardrail to view details, logs, and configuration":
    "点击护栏以查看详情、日志和配置",
  "Evaluation settings": "评估设置",
  "No data for this period": "此时间段内无数据",

  // Create vector store
  "is not a supported file type. Please upload PDF, TXT, DOCX, or MD files.":
    "不是受支持的文件类型。请上传 PDF、TXT、DOCX 或 MD 文件。",
  "must be smaller than 50MB!": "必须小于 50MB！",
  "Please upload at least one document": "请至少上传一个文档",
  "Please select a provider": "请选择提供商",
  "Please provide": "请提供",
  "Vector bucket name must be at least 3 characters": "向量存储桶名称至少需 3 个字符",
  "Index name must be at least 3 characters if provided": "如提供索引名称，则至少需 3 个字符",
  "No access token available": "无可用的访问令牌",
  "Successfully created vector store with": "已成功创建向量库，包含",
  "document(s). Vector Store ID:": "个文档。向量库 ID：",
  "Failed to create vector store:": "创建向量库失败：",
  "Upload documents and select a provider to create a new vector store with embedded content.":
    "上传文档并选择提供商，以创建包含嵌入内容的新向量库。",
  "Step 1: Upload Documents": "步骤 1：上传文档",
  "Upload one or more documents (PDF, TXT, DOCX, MD). Maximum file size: 50MB per file.":
    "上传一个或多个文档（PDF、TXT、DOCX、MD）。单个文件最大 50MB。",
  "Click or drag files to this area to upload": "点击或拖拽文件到此区域上传",
  "Support for single or bulk upload. Supported formats: PDF, TXT, DOCX, MD":
    "支持单个或批量上传。支持格式：PDF、TXT、DOCX、MD",
  "Uploaded Documents": "已上传文档",
  "Step 2: Configure Vector Store": "步骤 2：配置向量库",
  "Choose the provider and optionally provide a name and description for your vector store.":
    "选择提供商，并可选择性地为向量库提供名称和描述。",
  "Vector Store Name": "向量库名称",
  "Optional: Give your vector store a meaningful name": "可选：为向量库取一个有意义的名称",
  "e.g., Product Documentation, Customer Support KB":
    "例如：产品文档、客户支持知识库",
  "Optional: Describe what this vector store contains": "可选：描述此向量库包含的内容",
  "e.g., Contains all product documentation and user guides":
    "例如：包含所有产品文档和用户指南",
  "Select the provider for embedding and vector store operations":
    "选择用于嵌入和向量库操作的提供商",
  "Select a provider": "选择提供商",
  "Creating Vector Store...": "正在创建向量库...",
  "Vector Store Created Successfully": "向量库创建成功",
  "Vector Store ID:": "向量库 ID：",
  "Documents Ingested:": "已摄取的文档：",
};
