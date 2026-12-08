# YATAI CONSULTING V2.0 — 后台系统部署步骤

> 原则：网站继续由 GitHub Pages 从 `master` 部署；**不修改 DNS、不修改邮箱 MX 记录**。
> 后台服务使用 Cloudflare 免费提供的 `*.workers.dev` 地址，不需要新增域名记录。
> 所有密钥只保存在 Cloudflare（Worker Secrets）和 GitHub App 设置中，**绝不写入代码仓库**。
> 下列每一步都由您本人登录、授权或创建密钥；完成一步、回复结果后再进行下一步。

## 架构

```
访客浏览器 ──► yataiconsulting.com（GitHub Pages，静态网站，master 分支）
   │  表单提交 (HTTPS, CORS 仅允许本站)
   ▼
yatai-backend.<子域>.workers.dev（Cloudflare Worker）
   ├─ POST /api/inquiries   保存咨询 → D1 数据库 yatai-inquiries → 返回咨询编号
   ├─ /admin/               咨询管理后台（GitHub 登录 + 白名单 + 服务端会话）
   └─ /auth  /callback      Sveltia CMS 的 GitHub 登录
   
yataiconsulting.com/admin/（Sveltia CMS）──► GitHub 仓库 src/content/**（审核流程：PR → 发布）
```

## 第 0 步：准备

- 所有开发在分支 `redesign-v2`，不直接改 `master`。
- 回滚点：合并前在 `master` 打标签 `v1-before-v2`（见第 9 步）。

## 第 1 步：把 V2.0 后台代码提交到 redesign-v2（您）

1. GitHub Desktop 确认当前分支是 `redesign-v2`，Changes 为 0。
2. 把 Claude 提供的 ZIP 解压，把里面 `yataiconsulting-website` 文件夹中的**全部内容**复制到 `D:\Yatai-Website`，选择“替换目标中的文件”。（ZIP 不含 node_modules、dist、.git，不会删除您的任何文件。）
3. GitHub Desktop 会列出改动的文件。左下角填写 `V2.0 backend, CMS and inquiry system`，点 **Commit to redesign-v2**，再点 **Push origin**。
4. 只推送 `redesign-v2`，正式网站不变。

## 第 2 步：登录 Cloudflare 命令行工具（您）

在 `D:\Yatai-Website\backend` 打开终端（PowerShell）：

```powershell
npm install
npx wrangler login
```

浏览器会打开 Cloudflare 授权页面，点 **Allow**。完成后运行 `npx wrangler whoami`，把显示的账户名称告诉我（不需要发送任何密钥）。

## 第 3 步：创建 D1 数据库（您）

```powershell
npx wrangler d1 create yatai-inquiries
```

把输出中的 `database_id`（一串 UUID，不是密钥）发给我，或自行填入 `backend/wrangler.toml` 的 `database_id`。

然后建表：

```powershell
npx wrangler d1 migrations apply yatai-inquiries --remote
```

## 第 4 步：首次部署 Worker（您）

```powershell
npm run deploy
```

输出里会有地址 `https://yatai-backend.<您的子域>.workers.dev`。把这个地址发给我（它不是密钥），我会把它填进：
`backend/wrangler.toml` 的 `PUBLIC_ORIGIN`、`public/admin/config.yml` 的 `base_url`、`src/config/site.ts` 的 `inquiryApi`（`<地址>/api/inquiries`）。
在 `inquiryApi` 填好之前，网站表单保持原来的 WhatsApp/邮件方式，不会出现“假成功”。

此时后台还不能登录（还没有 GitHub App），这是正常的。

## 第 5 步：创建 GitHub App（您）

GitHub → 右上角头像 → **Settings → Developer settings → GitHub Apps → New GitHub App**：

| 项目 | 填写 |
|---|---|
| GitHub App name | `YATAI CONSULTING CMS`（如重名可加后缀） |
| Homepage URL | `https://yataiconsulting.com` |
| Callback URL | `https://yatai-backend.<子域>.workers.dev/callback` |
| Expire user authorization tokens | ✅ 勾选 |
| Request user authorization (OAuth) during installation | 不勾 |
| Webhook → Active | ❌ 取消勾选 |
| Repository permissions → Contents | Read and write |
| Repository permissions → Pull requests | Read and write（审核流程需要） |
| Repository permissions → Metadata | Read-only（自动） |
| 其他权限 | 全部 No access（尤其 Workflows、Administration） |
| Where can this GitHub App be installed? | Only on this account |

创建后：
1. 记下 **Client ID**（不是密钥，可以发给我）。
2. 点 **Generate a new client secret**，复制保存（**这是密钥，不要发给任何人，包括我**）。
3. 左侧 **Install App** → Install → **Only select repositories** → 只选 `yataiconsulting-website`。

## 第 6 步：把密钥写入 Cloudflare（您）

在 `backend` 目录逐条运行，按提示粘贴值（输入时不会显示）：

```powershell
npx wrangler secret put GITHUB_CLIENT_ID
npx wrangler secret put GITHUB_CLIENT_SECRET
npx wrangler secret put IP_HASH_SALT
```

`IP_HASH_SALT` 是随机字符串，用于把访客 IP 不可逆地哈希（数据库不保存原始 IP）。可用下面命令生成后粘贴：

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

然后再部署一次：`npm run deploy`。

## 第 7 步：邮件通知（需要您选择）

咨询**总是先保存到数据库**；邮件只是提醒，发送失败不影响保存，后台会显示通知状态。

| 方案 | DNS 改动 | 说明 |
|---|---|---|
| A. Resend 测试发件人（推荐起步） | 无 | 注册 resend.com，用 `onboarding@resend.dev` 发件，只能发到您注册 Resend 的邮箱。创建 API Key 后 `npx wrangler secret put RESEND_API_KEY`，并把 `NOTIFY_PROVIDER` 设为 `resend` |
| B. Cloudflare Email Service | 在 `cf-bounce` 子域新增记录（不改根域 MX），需要您另行批准 | 发件人可用 `notifications@yataiconsulting.com` |
| C. 暂不启用 | 无 | 在后台查看新咨询 |

## 第 8 步：上线前验证（Claude + 您）

- 在后台地址 `/admin/` 用 GitHub 登录 → 看到空列表。
- 用测试表单（redesign-v2 预览）提交一条测试咨询 → 显示咨询编号 → 后台出现 → 修改状态、加备注、导出 CSV → 删除测试数据。
- 打开 `https://yataiconsulting.com/admin/`（合并后）用 GitHub 登录 CMS → 新建草稿 → 送审 → 发布 → 撤回。

## 第 9 步：合并与正式发布（您批准后）

1. 回滚点：GitHub 仓库 → Releases/Tags → 在 `master` 最新提交上创建标签 `v1-before-v2`。
2. 在 GitHub 上从 `redesign-v2` 向 `master` 开 Pull Request，检查通过后由您点 **Merge**。
3. GitHub Actions 自动构建并部署到 GitHub Pages。

## 回滚

- **网站**：GitHub → `master` → 对合并提交点 **Revert**（或在 GitHub Desktop 中 Revert），Actions 自动重新部署 V1。
- **Worker**：`npx wrangler rollback`（回到上一个版本），或在 Cloudflare 后台 Workers → yatai-backend → Deployments 选择旧版本。
- **数据库**：D1 自带 Time Travel，可恢复到过去任一分钟（免费计划 7 天内，付费计划 30 天内）。建议每周在后台导出一次 CSV 作为离线备份。恢复命令：
  `npx wrangler d1 time-travel restore yatai-inquiries --timestamp=<时间>`。
- **CMS 内容**：每次发布都是一个 Git 提交，可在 GitHub 上 Revert。
