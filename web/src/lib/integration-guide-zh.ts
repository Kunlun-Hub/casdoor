/**
 * Simplified Chinese translations for Marketplace integration guides.
 *
 * Marketplace bundles ship English-only guide.json texts, so the installed
 * integration page would stay English in a Chinese console. Entries here
 * overlay the bundle guide field by field when the UI language is Chinese;
 * anything not translated falls back to the bundle text. Code blocks, field
 * values and {{variable}} placeholders are never translated.
 */
export interface GuideTranslation {
  headline?: string;
  summary?: string;
  steps?: Array<{title?: string; text?: string}>;
  tips?: string[];
  sources?: string[];
  description?: string;
}

export const GUIDE_ZH: Record<string, GuideTranslation> = {
  vaultwarden: {
    description: "通过 OpenID Connect 为 Vaultwarden 开启单点登录：SSO_* 配置项、重定向 URI 与邮箱验证检查。",
    headline: "Vaultwarden 单点登录",
    summary: "自 1.35.0 版起，Vaultwarden 可以通过 OpenID Connect 提供商让用户登录。接入 Casdoor 后，团队成员用在其他系统里相同的账号和多因素认证即可登录密码管理器。",
    steps: [
      {
        title: "配置 Vaultwarden",
        text: "在 Vaultwarden 1.35.0 或更高版本上设置以下环境变量（例如写在 Docker Compose 里），然后重启。Vaultwarden 会根据 `DOMAIN` 自动生成重定向 URI。",
      },
      {
        title: "登录",
        text: "用户现在可以在 Vaultwarden 登录页选择单点登录，在 Casdoor 完成登录后再解锁密码库。等所有人切换完成后，加上 `SSO_ONLY: \"true\"` 即可关闭邮箱密码登录。",
      },
    ],
    tips: [
      "`SSO_AUTHORITY` 必须与 `{{casdoorUrl}}/.well-known/openid-configuration` 里的 `issuer` 完全一致，末尾不要带斜杠。",
      "如果 ID 令牌里 `email_verified: false`，Vaultwarden 会拒绝该用户注册。用户通过验证码或魔法链接确认邮箱后（例如注册时），Casdoor 会把邮箱标记为已验证。",
      "Bitwarden 移动端 App 自 2026.1.0 版起支持 Vaultwarden 单点登录。",
    ],
    sources: ["Vaultwarden SSO 维基", "Vaultwarden 发布记录"],
  },
};
