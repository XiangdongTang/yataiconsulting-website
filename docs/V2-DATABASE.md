# YATAI CONSULTING V2.0 — 数据库结构与部署配置

数据库：Cloudflare D1（SQLite），名称 `yatai-inquiries`，绑定名 `DB`。
建表脚本：`backend/migrations/0001_init.sql`（以后结构变更新增 `0002_*.sql`，不修改已执行的文件）。

## 表

### inquiries — 咨询主表
| 字段 | 类型 | 说明 |
|---|---|---|
| id | INTEGER PK | 内部编号 |
| ref | TEXT UNIQUE | 对外咨询编号 `YC-YYYYMMDD-XXXXXX`（UTC 日期 + 6 位随机字符，不含易混淆的 0/O/1/I/L/U） |
| created_at / updated_at | TEXT | ISO 8601 UTC |
| name, company, country, email, whatsapp | TEXT | 客户资料（email 统一小写） |
| category | TEXT | 业务分类（必须在 `INQUIRY_CATEGORIES` 白名单内） |
| message | TEXT | 咨询内容（10–3000 字符） |
| source_page | TEXT | 提交页面路径 |
| consent_at | TEXT | 同意隐私说明的时间 |
| status | TEXT | New / Contacted / In Progress / Completed / Closed（数据库 CHECK 约束） |
| ip_hash | TEXT | 加盐 SHA-256，不保存原始 IP；不在后台界面显示 |
| notify_status | TEXT | pending / sent / failed / disabled |

### inquiry_activity — 跟进记录（只追加）
`id, inquiry_id → inquiries.id, created_at, actor, kind (created|note|status), from_status, to_status, note`

### audit_log — 管理审计
`id, created_at, actor, action (admin_login, admin_login_denied, cms_login, cms_login_denied, csv_export, inquiry_deleted), detail`

### sessions — 后台会话
`token_hash (SHA-256), login, created_at, expires_at`（Cookie 中的令牌原文不入库；8 小时过期；每日定时清理）

### rate_limits — 频率限制计数
`bucket, count, expires_at`（每日定时清理）

## Worker 配置（backend/wrangler.toml，公开，不含密钥）

| 变量 | 作用 |
|---|---|
| PUBLIC_ORIGIN | Worker 自身地址，用于 OAuth 回调和同源检查 |
| SITE_URL / CMS_URL | 网站和 CMS 地址 |
| ALLOWED_ORIGINS | 允许提交表单的网站来源 |
| CMS_ALLOWED_DOMAINS | 允许接收 CMS 登录令牌的域名 |
| ADMIN_GITHUB_LOGINS | 管理员 GitHub 账号白名单 |
| INQUIRY_CATEGORIES | 业务分类白名单（JSON 数组，须与表单完全一致） |
| RATE_LIMIT_* | 频率限制 |
| NOTIFY_PROVIDER / NOTIFY_TO / NOTIFY_FROM | 邮件通知 |

## 密钥（只用 `npx wrangler secret put` 写入 Cloudflare）

| Secret | 必需 | 说明 |
|---|---|---|
| GITHUB_CLIENT_ID | 是 | GitHub App Client ID |
| GITHUB_CLIENT_SECRET | 是 | GitHub App Client secret |
| IP_HASH_SALT | 是 | 随机字符串 |
| RESEND_API_KEY | 选用 Resend 时 | 邮件通知 |
| TURNSTILE_SECRET | 可选 | 启用人机验证 |

## 常用命令（在 backend 目录）

```
npm test                                   # 本地自动测试（不连接 Cloudflare）
node scripts/preview.mjs                   # 本地预览后台（DEMO 数据）
npm run deploy                             # 部署 Worker
npm run db:migrate:remote                  # 执行数据库迁移
npx wrangler d1 export yatai-inquiries --remote --output=backup.sql   # 整库备份
npx wrangler tail                          # 查看实时日志
```
