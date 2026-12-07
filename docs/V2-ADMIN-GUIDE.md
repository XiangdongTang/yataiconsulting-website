# YATAI CONSULTING V2.0 — 管理员操作说明

V2.0 有两个后台，都用您的 GitHub 账号登录（只有白名单账号 `XiangdongTang` 能进入）：

| 后台 | 地址 | 用途 |
|---|---|---|
| 内容管理（CMS） | `https://yataiconsulting.com/admin/` | 政策资讯、市场研究、文章、活动 |
| 咨询管理（Inquiry Desk） | `https://yatai-backend.<子域>.workers.dev/admin/` | 客户咨询、跟进、导出 |

增加管理员：把对方的 GitHub 用户名加入 `backend/wrangler.toml` 的 `ADMIN_GITHUB_LOGINS`（逗号分隔）并重新部署；CMS 还需要在 GitHub 仓库 Settings → Collaborators 给对方写权限。删除名字并部署后，对方的会话立即失效。

---

## 一、内容管理（CMS）

### 1. 三个栏目

- **Policy & Market Updates**（政策与市场资讯）：`Appears in` 选择 Policy & Risk Monitor（政策）或 Market Intelligence（市场研究）。
- **Insights & Research**（文章与研究）
- **Events & Networking**（活动）

### 2. 新增 → 审核 → 发布

1. 进入栏目 → **New**，填写内容 → **Save**：内容以 **Draft（草稿）** 保存在独立的审核分支（cms/…），**网站上看不到**。
2. 写完后把状态改为 **In Review（审核中）**。
3. 审核无误改为 **Ready（待发布）**。
4. 点 **Publish**：内容合并到 `master`，GitHub Actions 约 2 分钟后网站更新。

> 注意：仓库是公开的，草稿虽然不出现在网站上，但在 GitHub 的审核分支里可以被看到。不要在 CMS 中写入保密的客户或商业信息。

### 3. 修改

打开已发布条目 → 修改 → Save →（同样经过审核）→ Publish。文章请同时填写 **Last updated**。

### 4. 撤回

把 **Website status** 改为 **Withdrawn**，在 **Reason for withdrawal** 写原因 → 发布。条目从网站消失，但记录保留在仓库中，可随时改回 Published 恢复。也可以勾选 **Hide from the site (draft)** 临时隐藏。彻底删除用 **Delete**（不推荐）。

### 5. 定时发布

在 **Scheduled publication (UTC, optional)** 填写将来的时间并发布。网站每 3 小时自动重新构建一次，到时间后的第一次构建会显示该条目。需要立即上线：GitHub → Actions → Deploy… → **Run workflow**。
（时间换算：越南 UTC+7、中国 UTC+8，例如北京时间 9:00 = UTC 1:00。）

### 6. 政策资讯的核验规则（网站自动执行）

一条 **Policy & Risk Monitor** 资讯必须同时满足以下条件才会显示，否则**网站构建直接失败**或该条目被隐藏：

| 字段 | 要求 |
|---|---|
| Sources | 至少一个，官方原始出处排在第一 |
| Issuing authority | 必填（发布机构） |
| Scope of application | 必填（适用范围） |
| Verified on | 必填（您对照官方原文核验的日期） |
| Verification status | 只有 **Verified against official source** 或 **Reported by credible secondary sources** 会显示；**Developing** 和 **Analysis** 级别的政策条目不会出现在 Policy & Risk 栏目 |
| Document number / Effective date | 有则必填 |

核验方法：逐条对照官方原文核对发布机构、文号、发布日期、生效日期、适用范围；无法核实的，状态选 Withdrawn 或勾选 Hide，暂缓发布。

### 7. 图片

上传到 `public/images/uploads/`。只允许 JPG、PNG、WebP、GIF、AVIF 和 PDF。SVG、HTML、JS 等文件会被自动检查拦截，网站不会部署。

### 8. 安全限制

CMS 只能修改 `src/content/` 和 `public/images/uploads/`。如果某次提交改到了其他文件，GitHub Actions 的“CMS content guard”会失败并阻止部署。

---

## 二、咨询管理（Inquiry Desk）

### 1. 咨询怎样进入后台

访客在网站提交表单 → 服务器校验并保存到数据库 → 返回咨询编号（例如 `YC-20261206-7KQ4M2`）→ 网站才显示“已收到并保存”和编号。网络中断、服务器错误、频率超限或没有返回编号时，网站明确显示“未发送”，并提供已填好内容的 WhatsApp 和邮件按钮（消息中的网址固定为 https://yataiconsulting.com）。

### 2. 列表

- 顶部按状态统计，点击可筛选。
- 按关键词（编号、姓名、公司、邮箱、电话、国家、内容）、状态、业务分类、日期范围筛选。
- 列表时间按您电脑的时区显示；CSV 中为 UTC 时间。

### 3. 处理一条咨询

点击某行进入详情：

- **Processing status**：New → Contacted → In Progress → Completed → Closed，选择后点 **Update status**。
- **Follow-up notes**：记录电话内容、报价、下一步，点 **Add note**。备注只能新增，不能修改，保证记录完整。
- **History**：自动记录接收时间、每次状态变化（谁、何时）和备注。
- 点击邮箱或 WhatsApp 可直接联系客户。

### 4. 导出 CSV

在列表页设好筛选条件 → **Export CSV**（最多 5,000 条，Excel 可直接打开）。每次导出都会记入 **Activity log**。导出文件含客户个人信息，请勿外传。

### 5. 删除（隐私请求）

详情页 → **Delete permanently…** → 输入咨询编号确认。删除不可恢复（仅能通过数据库 Time Travel 在保留期内恢复整库），并记入 Activity log。

### 6. 活动日志

**Activity log** 显示最近 100 条：登录、被拒绝的登录、导出、删除。

### 7. 退出

右上角 **Sign out**。会话 8 小时后自动失效。

---

## 三、防垃圾与安全机制（自动运行）

- 隐藏陷阱字段、3 秒最短填写时间、字段格式和长度校验、业务分类白名单（必须与表单“Type of inquiry”选项一致，构建时自动检查）。
- 频率限制：同一来源 10 分钟最多 5 次、24 小时 20 次；全站 24 小时 300 次（可在 wrangler.toml 调整）。
- 只接受来自 yataiconsulting.com 的提交。
- 数据库不保存访客原始 IP，只保存加盐哈希。
- 所有后台接口在服务器端检查登录会话和白名单；修改操作另有防跨站请求检查。
- 可选：开启 Cloudflare Turnstile 人机验证（设置 `TURNSTILE_SECRET` 并在表单加入组件）。
