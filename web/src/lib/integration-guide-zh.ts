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
  argocd: {
    description: "通过 OpenID Connect 将 Argo CD 连接到 Casdoor：argocd-cm 中的 oidc.config、客户端密钥、PKCE、CLI 登录以及基于 Casdoor 群组的 RBAC。",
    headline: "Argo CD 单点登录",
    summary: "Argo CD 可以直接使用现有的 OpenID Connect 提供商，无需其内置的 Dex。接入 Casdoor 后，用户可使用 Casdoor 账号登录 Argo CD UI 和 CLI，并由 Casdoor 群组决定其权限。",
    steps: [
      {
        title: "保存客户端密钥",
        text: "将客户端密钥放入 `argocd-secret` Secret 中，`oidc.config` 可在那里引用它。",
      },
      {
        title: "在 argocd-cm 中配置 OIDC",
        text: "将 Casdoor 添加到 `argocd-cm` ConfigMap。Casdoor 会将用户的群组放入 ID token，Argo CD 正是从那里读取群组。",
      },
      {
        title: "按群组授予权限",
        text: "在 `argocd-rbac-cm` 中将 Casdoor 群组映射到 Argo CD 角色。此处 `argocd-admins` 成员获得完整访问权限，其他人只能查看。",
      },
      {
        title: "登录",
        text: "Argo CD 登录页现在有 **Log in via Casdoor** 按钮，`argocd login argocd.example.com --sso` 会在浏览器中打开 Casdoor。",
      },
    ],
    tips: ["Argo CD 无需重启即可读取 `oidc.config` 的变更，但用户必须重新登录才能获得新的群组成员身份。"],
    sources: ["Argo CD user management"],
  },
  aurora: {
    description: "磨砂玻璃卡片后方是被你的强调色晕染的粉彩色网状渐变，配柔和圆角字段和渐变按钮。仅使用 CSS，因此组织管理员即可安装。",
  },
  "auth0-migration": {
    description: "通过 Auth0 Management API 将 Auth0 租户迁移到 Casdoor：用户及其用户 ID 和社交账号关联、来自 Auth0 导出的密码哈希、应用及其 client ID 和 secret、作为群组的组织，以及角色及其用户。",
    headline: "将 Auth0 租户迁移到 Casdoor",
    summary: "Casdoor 通过 Auth0 Management API 读取租户，并在应用前预览将要添加的内容。用户保留其 Auth0 用户 ID（即令牌中的 `sub`）以及到 Google、GitHub 等社交提供商的关联；应用保留其 client ID 和 secret；组织变为用户组。Auth0 仅通过支持工单提供密码哈希，因此请将该文件随迁移一起上传，让用户保留密码。",
    steps: [
      {
        title: "创建机器对机器应用",
        text: "在 Auth0 仪表盘中创建一个 Machine to Machine 应用，授予其对 **Auth0 Management API** 的以下权限。复制其 client ID 和 client secret。",
      },
      {
        title: "安装 Auth0 Migration",
        text: "在 Casdoor 的 **集成市场** 页面中，将 Auth0 Migration 安装到租户要迁入的组织。",
      },
      {
        title: "创建迁移",
        text: "在 **管理 > 迁移** 下为该组织添加迁移，操作选择 Auth0 Migration，将 host 设为租户的域名（不是自定义域名），并填写应用的 client ID 和 secret。",
      },
      {
        title: "上传密码哈希",
        text: "Auth0 仅在付费计划下通过支持工单导出数据库用户的密码哈希。上传你获得的文件并随迁移一并使用；没有该文件时，数据库连接的用户首次登录 Casdoor 时需要设置新密码。",
      },
      {
        title: "预览并应用",
        text: "点击 **测试连接** 和 **预览** 查看将添加的内容以及无法导入的内容，然后点击 **应用**。之后再次应用只会添加新增内容，**撤销** 会删除迁移添加的所有内容。",
      },
    ],
    tips: ["用户以其 Auth0 用户 ID 命名（例如数据库用户的 `64b1f...`），并像以前一样使用邮箱登录。", "Auth0 不会导出签名密钥或 MFA 因素：切换后用户需要重新登录，启用了 MFA 的用户需重新注册。", "报告会列出用户登录时使用的社交连接；请将这些提供商同样添加到 Casdoor 应用中，以保持关联可用。"],
    sources: ["Auth0 Management API", "Auth0：导出密码哈希"],
  },
  authelia: {
    description: "让用户通过 OpenID Connect 经 Authelia 登录 Casdoor：提供商设置，以及要添加到 Authelia 配置中的客户端。",
    headline: "使用 Authelia 登录 Casdoor",
    summary: "Authelia 的 OpenID Connect 提供商可让其他应用使用 Authelia 账号和第二因素让用户登录。将其添加到 Casdoor，你的 Casdoor 应用即可获得相同的登录方式。",
    steps: [
      {
        title: "生成客户端密钥",
        text: "Authelia 以哈希形式存储客户端密钥。下面会打印一个随机密钥及其摘要：Casdoor 使用该密钥，Authelia 配置使用摘要。",
      },
      {
        title: "将 Casdoor 注册为客户端",
        text: "向 Authelia 配置中添加一个客户端，任选一个客户端 ID，然后重启 Authelia。",
      },
    ],
    tips: ["Authelia 不支持 RP-initiated logout，因此退出 Casdoor 不会影响 Authelia 会话。", "Authelia 的 ID token 保持精简，并从其 userinfo 端点返回 profile 和 email claims，Casdoor 会读取这些内容，因此无需 `claims_policy`。", "如果发现文档显示的 URL 不正确，请检查反向代理发送给 Authelia 的 `X-Forwarded-Proto` 和 `Host` 请求头。"],
    sources: ["Authelia OpenID Connect", "Authelia OIDC clients", "Authelia OIDC claims"],
  },
  authentik: {
    description: "让用户通过 OpenID Connect 使用 authentik 账号登录 Casdoor：提供商设置，以及要在 authentik 中创建的应用和 OAuth2 提供商。",
    headline: "使用 authentik 登录 Casdoor",
    summary: "将 authentik 作为 OpenID Connect 提供商添加到 Casdoor，用户即可使用他们在 authentik 中已有的账号、MFA 和策略登录你的 Casdoor 应用。",
    steps: [
      {
        title: "创建应用",
        text: "在 authentik 管理界面中，打开 **Applications → Applications** 并点击 **New Application**。为其命名，将 slug 设置为 `{{appSlug}}`，并选择 **OAuth2/OpenID Connect** 作为提供商类型。",
      },
      {
        title: "配置提供商",
        text: "在提供商步骤中，保持客户端类型为 confidential，添加严格的 redirect URI，并选择一个签名密钥：",
      },
      {
        title: "复制凭据",
        text: "完成向导，打开提供商并复制其 **Client ID** 和 **Client Secret**。",
      },
    ],
    tips: ["authentik 提供商的 issuer 包含应用 slug 并以斜杠结尾，例如 `{{authentikUrl}}/application/o/{{appSlug}}/`。Casdoor 会将其与 token 的 issuer 进行比较，因此 slug 必须匹配。", "务必选择签名密钥。没有签名密钥时，authentik 会使用客户端密钥签署 token，且不会发布任何密钥。", "自 authentik 2025.10 起，除非更改 email scope mapping，否则 `email_verified` 为 false，因此 Casdoor 接收到的邮箱为未验证状态。"],
    sources: ["authentik OAuth2 provider"],
  },
  backdrop: {
    description: "你自己的图片铺满整个页面背景，略微调暗，上方是磨砂玻璃卡片。它自带一幅黄昏山景；提供任意图片地址即可使用你自己的图片。组织管理员可以安装它。",
  },
  bare: {
    description: "只有表单：没有卡片，没有背景，一个小尺寸左对齐的 Logo，安静的文字选项卡，细线字段和圆形按钮，留白充足。仅使用 CSS，因此组织管理员即可安装。",
  },
  blueprint: {
    description: "一幅技术图纸：蓝图蓝格纸上的白线，带图注式标签的边框表单，虚线字段和制图字体。它从 Google Fonts 加载 Share Tech Mono 字体。组织管理员可以安装它。",
  },
  brutal: {
    description: "新粗野主义：粗黑描边、硬偏移阴影和点状页面上的醒目强调色；悬停时按钮会按下。选择明亮的强调色，其上的文字保持黑色。仅使用 CSS，因此组织管理员即可安装。",
  },
  catppuccin: {
    description: "Catppuccin Mocha 配色：温暖深色底上的柔和粉彩，圆润温馨，默认以淡紫色为强调色。仅使用 CSS，因此组织管理员即可安装。",
  },
  chaoxing: {
    description: "让师生用超星学习通账号登录 Casdoor：按超星微服务开放平台的 OAuth 接口填好了授权、换取 access_token 和获取用户信息的地址。",
    headline: "用超星学习通账号登录 Casdoor",
    summary: "学校的老师和学生大多已经有学习通账号。把超星加成 Casdoor 的登录方式，大家用学习通账号就能登录你的 Casdoor 应用，账号、权限和其他登录方式仍由 Casdoor 管理。",
    steps: [
      {
        title: "注册超星微服务开放平台账号",
        text: "在超星微服务开放平台 `open.chaoxing.com` 注册账号。个人账号只能调用 OAuth 认证接口，接登录已经够用；企业账号要等平台审核。",
      },
      {
        title: "创建应用",
        text: "在开放平台上传一个应用（全网可用的市场应用），或在学校的微服务单位里用应用链接地址建自建应用。服务地址填 Casdoor 的回调地址：",
      },
      {
        title: "查看 APP ID 和 APP KEY",
        text: "应用建好后在开放平台查看它的 **APP ID** 和 **APP KEY**。在 Casdoor 里安装时，Client ID 填 APP ID，Client secret 填 APP KEY。",
      },
    ],
    tips: ["超星要求授权时账号已经登录学习通，没登录会返回错误 10013，所以最适合从学习通、超星微服务平台里点进来的场景。", "Casdoor 用学习通的用户 ID（`uid`）关联账号，显示名取姓名。学工号在不同学校可能重复，所以没有用作用户名。", "这个集成是按超星公开的接口文档写的，还没有用真实应用走通过；遇到问题请到 GitHub 的 casdoor/casdoor 提 issue。"],
    sources: ["超星微服务开放平台：对接流程", "应用方获取认证 code 码", "应用方获取授权 access_token", "获取用户信息接口"],
  },
  civic: {
    description: "朴素且无障碍，如公共服务网站：黑色页眉配蓝色条纹、无卡片、大号粗体标签、粗边框输入框、黄色聚焦环和实心按钮。仅使用 CSS，因此组织管理员即可安装。",
  },
  cupertino: {
    description: "通透的灰色页面配柔和的白色卡片、大号圆角输入框、用于切换登录方式的分段控件和高大的按钮，使用访客设备上的系统字体。仅使用 CSS，因此组织管理员即可安装。",
  },
  dracula: {
    description: "Dracula 配色：深紫灰色的夜幕配粉色与紫色高亮、渐变按钮和青色链接。仅使用 CSS，因此组织管理员即可安装。",
  },
  fluent: {
    description: "带柔和阴影的方形白色卡片置于粉彩晕染背景之上，下划线式输入框，右侧是紧凑的方形按钮，秉承 Fluent Design 的风格。仅使用 CSS，因此组织管理员即可安装。",
  },
  gitea: {
    description: "将 Casdoor 作为 OpenID Connect 认证源添加到 Gitea：add-oauth 命令、回调 URL，以及通过 Casdoor 群组指定管理员。",
    headline: "Gitea 单点登录",
    summary: "Gitea 通过 OAuth2 认证源登录用户，其中包括 OpenID Connect 提供商。将 Casdoor 添加为其中之一，开发者即可用自己的 Casdoor 账号登录你的 Git 服务器。",
    steps: [
      {
        title: "添加认证源",
        text: "在 Gitea 服务器上运行此命令（使用 Docker 时，在前面加上 `docker exec -u git <container>`），或在 **Site Administration → Authentication Sources** 中选择 **OAuth2** 和 **OpenID Connect** 提供商，填入相同的值。",
      },
      {
        title: "登录",
        text: "Gitea 登录页现在多了一个 **Sign in with Casdoor** 按钮。首次登录时，用户可注册新的 Gitea 账号或关联已有账号。`gitea-admins` 的成员将成为 Gitea 管理员。",
      },
    ],
    tips: ["若想跳过注册表单、直接创建账号，请在 `app.ini` 的 `[oauth2_client]` 节中设置 `ENABLE_AUTO_REGISTRATION = true`。"],
    sources: ["Gitea 命令行"],
  },
  gitlab: {
    description: "配置自建 GitLab，通过 OpenID Connect 用 Casdoor 登录用户：gitlab.rb 提供商设置、账号创建和基于群组的管理员。",
    headline: "自建 GitLab 单点登录",
    summary: "自建 GitLab 通过 OmniAuth 提供商登录用户，包括任意 OpenID Connect 提供商。以 Casdoor 作为提供商，开发者可用同一个账号登录 GitLab 和你的其他工具。",
    steps: [
      {
        title: "将 Casdoor 添加到 gitlab.rb",
        text: "GitLab 只通过 HTTPS 与 OpenID 提供商通信，因此请通过 HTTPS 提供 Casdoor 服务。将以下内容添加到 `/etc/gitlab/gitlab.rb`，然后运行 `sudo gitlab-ctl reconfigure`。",
      },
      {
        title: "映射 Casdoor 群组（GitLab Premium 和 Ultimate）",
        text: "若要让 Casdoor 群组的成员成为 GitLab 管理员，或将外包人员标记为外部用户，请在 `client_options` 内添加一个 `gitlab` 块。将 Casdoor 应用的 **Token group format** 设置为 **Name**，以便值能对应上。",
      },
      {
        title: "登录",
        text: "登录页现在多了一个 **Casdoor** 按钮。已有 GitLab 账号的用户可在 **User settings → Account → Service sign-in** 中关联 Casdoor。",
      },
    ],
    tips: ["`omniauth_allow_single_sign_on` 允许 GitLab 在首次登录时创建账号，而 `omniauth_block_auto_created_users = false` 则让新用户无需等待管理员批准即可进入。", "`uid_field: \"sub\"` 将每个 GitLab 身份与 Casdoor 用户 ID 绑定，用户改名时该 ID 不会改变。"],
    sources: ["GitLab OpenID Connect"],
  },
  "gitlab-self-managed": {
    description: "让用户通过 OpenID Connect 用自建 GitLab 上的账号登录 Casdoor：提供商设置，以及要在 GitLab 中创建的 OAuth 应用。",
    headline: "用自建 GitLab 登录 Casdoor",
    summary: "GitLab 本身也是 OpenID Connect 提供商。Casdoor 内置的 GitLab 提供商只能连接 gitlab.com；此模板将 Casdoor 指向你自己的 GitLab，让开发者用他们每天都在用的账号登录。",
    steps: [
      {
        title: "在 GitLab 中创建 OAuth 应用",
        text: "以管理员身份打开 **Admin → Applications**，点击 **Add new application**。（群组的 **Settings → Applications** 或你自己的 **Edit profile → Applications** 也可以，只是没有 Trusted 选项。）填写：",
      },
      {
        title: "复制凭据",
        text: "保存应用，并复制 **Application ID**（即 client ID）和 **Secret**。GitLab 以哈希形式存储 Secret，因此这是你唯一能看到它的机会。",
      },
    ],
    tips: ["GitLab 只会为设置了公开邮箱地址的用户发送 `email`。其他用户进入 Casdoor 时将没有邮箱。", "在 GitLab 中续订 Secret 后，登录将中断，直到你把新的 Secret 填入 Casdoor。"],
    sources: ["GitLab 作为 OpenID Connect 提供商", "GitLab 作为 OAuth 2.0 提供商", "GitLab OAuth 2.0 API"],
  },
  grafana: {
    description: "通过 OpenID Connect 为 Grafana 配置 Casdoor 单点登录：Generic OAuth 设置、PKCE，以及将 Casdoor 群组映射为 Grafana 角色。",
    headline: "Grafana 单点登录",
    summary: "Grafana 的 Generic OAuth 可与任意 OpenID Connect 提供商配合使用。将其指向 Casdoor 后，用户即可用自己的 Casdoor 账号登录 Grafana，包括 MFA 和社交登录，其 Grafana 角色则由 Casdoor 群组决定。",
    steps: [
      {
        title: "配置 Grafana",
        text: "将这一节添加到 `grafana.ini` 中，或者将相同的配置项设置为 `GF_AUTH_GENERIC_OAUTH_*` 环境变量。`root_url` 必须是用户在浏览器中打开的地址，因为 Grafana 会据此构建回调 URL。",
      },
      {
        title: "登录",
        text: "重启 Grafana。登录页现在会出现一个 **使用 Casdoor 登录** 按钮。`grafana-admins` 的成员将成为 Admin，`grafana-editors` 的成员将成为 Editor，其他所有人则为 Viewer。",
      },
    ],
    tips: ["Grafana 会先根据 ID token 评估 `role_attribute_path`，然后再看 userinfo 响应。Casdoor 的 ID token 还会以对象形式列出用户的角色，因此如果你更倾向于使用 Casdoor 角色而非群组，`contains(roles[*].name, 'admin')` 同样有效。", "Grafana 要求每个用户都有电子邮箱地址，因此请确保你的 Casdoor 用户都已填写邮箱。"],
    sources: ["Grafana Generic OAuth"],
  },
  halves: {
    description: "无任何 HTML 的分屏布局：表单位于左半部分的白色区域，右半部分是你所选的颜色，并带有圆环和点阵网格。纯 CSS，因此组织管理员即可安装。",
  },
  immich: {
    description: "让用户使用 Casdoor 登录 Immich：Immich 管理后台中的 OAuth 设置、Web 和移动端重定向 URI，以及存储标签映射。",
    headline: "Immich 单点登录",
    summary: "Immich 支持通过任意 OpenID Connect 提供商进行 OAuth 登录，浏览器和移动应用均可。接入 Casdoor 后，家人或同事即可用自己已有的账号登录你的照片库。",
    steps: [
      {
        title: "在 Immich 中配置 OAuth",
        text: "在 Immich 中打开 **Administration → Settings → OAuth**，启用 OAuth 并填写：",
      },
      {
        title: "登录",
        text: "保存后，在无痕窗口中打开 Immich：登录页会出现一个 **使用 Casdoor 登录** 按钮。现有用户可以在 **Account Settings → OAuth** 下关联自己的账号。",
      },
    ],
    tips: ["Immich 会按电子邮箱将 OAuth 用户与现有账号匹配，因此请为 Casdoor 用户填写与他们在 Immich 中使用的相同邮箱。", "**Auto Launch** 会跳过 Immich 登录页，直接跳转到 Casdoor。"],
    sources: ["Immich OAuth"],
  },
  keycloak: {
    description: "让用户通过 OpenID Connect 使用 Keycloak 账号登录 Casdoor：Keycloak realm 的提供商设置，以及需要在 Keycloak 一侧创建的客户端。",
    headline: "使用 Keycloak 登录 Casdoor",
    summary: "已经在运行 Keycloak？将其作为 OpenID Connect 提供商添加到 Casdoor，用户即可用 Keycloak 账号登录你的 Casdoor 应用，其余事项则由 Casdoor 处理：其他社交登录、MFA、应用和权限。",
    steps: [
      {
        title: "在 Keycloak 中创建客户端",
        text: "在 Keycloak 管理控制台中，切换到 `{{realm}}` realm，打开 **Clients** 并点击 **Create client**。将客户端类型选为 **OpenID Connect**，输入一个客户端 ID，例如 `casdoor`，然后点击 **Next**。",
      },
      {
        title: "开启客户端认证",
        text: "开启 **Client authentication** 并保持 **Standard flow** 启用，点击 **Next**，然后填写登录设置：",
      },
      {
        title: "复制客户端密钥",
        text: "保存客户端，打开其 **Credentials** 标签页并复制 **Client secret**。客户端 ID 就是你刚才输入的那个。",
      },
    ],
    tips: ["Keycloak 会精确匹配重定向 URI，因此请填写用户实际使用的 Casdoor 地址，并避免使用通配符。", "Casdoor 会将每个账号与 Keycloak 用户 ID（`sub`）关联，因此在 Keycloak 中重命名用户不会产生第二个 Casdoor 账号。"],
    sources: ["Keycloak OpenID Connect endpoints", "Keycloak getting started"],
  },
  "keycloak-migration": {
    description: "通过 Keycloak 的 realm 导出将 realm 迁移到 Casdoor：用户及其 ID、密码哈希、验证器应用和社交账号绑定、用户组、OpenID Connect 客户端及其 client ID 和密钥、realm 角色与客户端角色，以及签名密钥，使应用程序无需改动即可继续工作。",
    headline: "将 Keycloak realm 迁移到 Casdoor",
    summary: "使用 `kc.sh` 导出 realm，将文件上传到 Casdoor 迁移，并在应用前预览将要添加的内容。用户保留其 ID（即令牌中的 `sub`），并使用其 Keycloak 密码登录；客户端保留其 client ID 和 secret；realm 的签名密钥连同其 key ID 一起迁移，使令牌以及校验这些令牌的应用继续工作。",
    steps: [
      {
        title: "导出 realm",
        text: "在 Keycloak 服务器上运行 `kc.sh export --dir /tmp/export --realm <realm> --users realm_file`。对于用户较多的 realm，`--users different_files --users-per-file 5000` 会将其写入多个文件，这些文件可以一起上传。管理控制台的部分导出不含用户且隐藏 client secret，因此请使用 `kc.sh`。",
      },
      {
        title: "安装 Keycloak Migration",
        text: "在 Casdoor 的 **集成市场** 页面中，将 Keycloak Migration 安装到 realm 要迁入的组织。",
      },
      {
        title: "创建迁移",
        text: "在 **管理 > 迁移** 下为该组织添加迁移，操作选择 Keycloak Migration 并上传导出文件。如果文件包含多个 realm，请将 metadata 设置为要导入的 realm。",
      },
      {
        title: "预览并应用",
        text: "点击 **预览** 查看将添加多少个证书、用户组、应用、用户和角色，哪些已存在以及哪些无法导入及原因，然后点击 **应用**。之后再次应用只会添加新增内容，**撤销** 会删除迁移添加的所有内容。",
      },
      {
        title: "切换应用",
        text: "将应用的 issuer 或发现 URL 指向 Casdoor。导入的应用会以该 realm 的密钥及其 Keycloak key ID 签发令牌并使用标准 JWT 格式，报告中列出的身份提供商需要作为应用的提供商添加到 Casdoor。",
      },
    ],
    tips: ["Keycloak 密码使用 PBKDF2 或 Argon2 的用户可像以前一样登录，Casdoor 会在其首次登录时按自己的方式重新哈希。", "在 Keycloak 中注册的验证器应用继续可用，用户无需重新扫描二维码。", "来自 LDAP 用户联邦的用户在导出中没有密码：请改为将 LDAP 服务器添加到 Casdoor。"],
    sources: ["Keycloak：导入和导出 realm", "Keycloak：密码哈希"],
  },
  material: {
    description: "柔和灰色页面上的一张带大圆角的白色卡片，56px 描边输入框，右侧是胶囊形按钮，秉承 Material Design 的风格。纯 CSS，因此组织管理员即可安装。",
  },
  midnight: {
    description: "深色登录页，磨砂卡片后方透出你所选强调色的柔和光晕。纯 CSS，因此组织管理员即可安装。",
  },
  mono: {
    description: "纯黑白：渐隐网格之上是一张细线边框的卡片，配白色按钮，没有其他元素争夺注意力。纯 CSS，因此组织管理员即可安装。",
  },
  nextcloud: {
    description: "使用 OpenID Connect 用户后端（user_oidc）为 Nextcloud 配置 Casdoor 单点登录：提供商命令、用户 ID 与群组映射。",
    headline: "Nextcloud 单点登录",
    summary: "Nextcloud 的 OpenID Connect 用户后端应用（user_oidc）会根据 OpenID Connect 提供商创建 Nextcloud 账号。以 Casdoor 作为提供商时，用户可用 Casdoor 账号登录 Nextcloud，其 Casdoor 群组也会成为 Nextcloud 群组。",
    steps: [
      {
        title: "安装 OpenID Connect 应用",
        text: "从 Nextcloud 应用商店安装 **OpenID Connect user backend**，或使用 occ：",
      },
      {
        title: "将 Casdoor 添加为提供商",
        text: "在 Nextcloud 目录下运行此命令。它将提供商命名为 Casdoor，将 Nextcloud 用户 ID 映射为 Casdoor 用户名而非哈希值，并根据 `groups` claim 创建 Nextcloud 群组。",
      },
      {
        title: "登录",
        text: "Nextcloud 登录页现在会出现一个 **使用 Casdoor 登录** 按钮。若要将所有人直接送往 Casdoor，请关闭其他登录方式；管理员仍可通过在登录 URL 后添加 `?direct=1` 访问常规登录表单。",
      },
    ],
    tips: ["上述映射读取的是 Casdoor 的默认 ID token，其中 `name` 是用户名，`displayName` 是显示名称。如果你将应用的 **Token format** 切换为 JWT-Standard，则应改为将用户 ID 映射到 `preferred_username`、将显示名称映射到 `name`；该格式不包含群组信息。", "若不加 `--unique-uid=0`，Nextcloud 会将每个用户存储在由提供商和用户 ID 生成的哈希值之下，这在有多个提供商时更安全，但可读性较差。"],
    sources: ["Nextcloud user_oidc"],
  },
  nord: {
    description: "Nord 配色：北极石板灰搭配霜蓝强调色与清冷的极光光晕，沉稳且对比度低。仅使用 CSS，因此组织管理员即可安装。",
  },
  "okta-migration": {
    description: "通过 Okta API 将 Okta 组织迁移到 Casdoor：用户及其 Okta 用户 ID 和资料、用户组及其成员，以及 OpenID Connect 应用及其 client ID 和密钥。Okta 从不导出密码哈希，因此 Casdoor 会在用户首次登录时向 Okta 校验其密码，校验通过后再将其保存。",
    headline: "将 Okta 组织迁移到 Casdoor",
    summary: "Casdoor 使用 API 令牌通过 Okta API 读取组织，并在应用前预览将要添加的内容。用户保留其 Okta 用户 ID（即令牌中的 `sub`）和资料；用户组保留其成员；OpenID Connect 应用保留其 client ID 和 secret。Okta 从不导出密码哈希，因此每个用户首次登录时 Casdoor 会向 Okta 校验密码然后再保存：在用户完成首次登录之前请保持 Okta 运行。",
    steps: [
      {
        title: "创建 API 令牌",
        text: "在 Okta Admin Console 中，打开 **Security > API > Tokens** 并点击 **Create token**。请以超级管理员身份创建，或使用能读取用户、用户组和应用的管理员身份：只有超级管理员的令牌会返回应用的 client secret。复制该令牌。",
      },
      {
        title: "安装 Okta Migration",
        text: "在 Casdoor 的 **集成市场** 页面中，将 Okta Migration 安装到 Okta 组织要迁入的组织。",
      },
      {
        title: "创建迁移",
        text: "在 **管理 > 迁移** 下为该组织添加迁移，操作选择 Okta Migration，将 host 设为 Okta 组织的域名，将 client secret 设为 API 令牌。client ID 留空。",
      },
      {
        title: "预览并应用",
        text: "点击 **测试连接** 和 **预览** 查看将添加的内容以及无法导入的内容，然后点击 **应用**。之后再次应用只会添加新增内容，**撤销** 会删除迁移添加的所有内容。",
      },
      {
        title: "切换应用",
        text: "将应用的 issuer 或发现 URL 指向 Casdoor，同时保留其 client ID 和 secret。在用户至少登录 Casdoor 一次之前，请保留 Okta 组织和迁移，因为在此之前的密码都会向 Okta 校验。",
      },
    ],
    tips: ["用户以其 Okta 登录名命名（通常就是邮箱），并像以前一样使用该登录名登录。", "通过 Active Directory 或 LDAP 登录 Okta 的用户同样保留其密码，只要 Okta 仍能访问该目录。", "Okta 不会导出其签名密钥或 MFA 因素：切换后用户需要重新登录，启用了 MFA 的用户需重新注册。"],
    sources: ["Okta API：用户", "Okta：创建 API 令牌"],
  },
  "open-webui": {
    description: "通过 OpenID Connect 为 Open WebUI 配置 Casdoor 单点登录：OAuth 环境变量、注册，以及从 Casdoor 群组同步群组。",
    headline: "Open WebUI 单点登录",
    summary: "Open WebUI 是面向本地与托管模型的自托管聊天界面，可通过任意 OpenID Connect 提供商让用户登录。接入 Casdoor 后，团队成员可使用公司账号登录，并由 Casdoor 群组决定他们能看到哪些模型和工具。",
    steps: [
      {
        title: "设置 OAuth 环境变量",
        text: "将这些添加到 Open WebUI 容器中并重启。`OPENID_PROVIDER_URL` 是 Casdoor 的发现文档。",
      },
      {
        title: "登录",
        text: "登录页面现在有一个 **使用 Casdoor 继续** 按钮。启用群组管理后，每次登录都会将用户的 Open WebUI 群组与其 Casdoor 群组同步。",
      },
    ],
    tips: ["Open WebUI 只会将用户加入 Open WebUI 中已存在的群组。请先创建这些群组，或设置 `ENABLE_OAUTH_GROUP_CREATION=true` 以在登录时创建。", "默认情况下，这些环境变量是配置的唯一来源，管理面板中的 OAuth 部分为只读。", "如果希望现有本地用户切换到 Casdoor 后保留其聊天记录，请设置 `OAUTH_MERGE_ACCOUNTS_BY_EMAIL=true`。"],
    sources: ["Open WebUI SSO", "Open WebUI SSO 故障排除"],
  },
  paper: {
    description: "编辑排版风格：奶油色页面、衬线字体、下划线输入框上方的小型大写标签，以及墨色按钮。仅使用 CSS，因此组织管理员即可安装。",
  },
  pixel: {
    description: "8 位游戏菜单：像素字体、阶梯状边框、繁星夜空、闪烁的 PRESS START，以及按下时会凹陷的粗大按钮。它会从 Google Fonts 加载 Press Start 2P 字体。组织管理员即可安装。",
  },
  portainer: {
    description: "使用 Portainer 的自定义 OAuth 提供商为 Portainer 配置 Casdoor 单点登录：端点、用户标识符、作用域和自动创建用户。",
    headline: "Portainer 单点登录",
    summary: "Portainer 的自定义 OAuth 提供商可与 Casdoor 的 OAuth 2.0 端点配合使用，因此用户可以使用 Casdoor 账号管理容器，无需再使用单独的 Portainer 密码。",
    steps: [
      {
        title: "在 Portainer 中配置 OAuth",
        text: "在 Portainer 中打开 **设置 → 身份验证**，选择 **OAuth**，开启 **使用 SSO** 和 **自动预配用户**，选择 **自定义** 提供商并填写：",
      },
      {
        title: "登录",
        text: "保存并退出登录。Portainer 登录页面现在有一个 **使用 OAuth 登录** 按钮，可将用户跳转到 Casdoor。",
      },
    ],
    tips: ["自动预配创建的新用户在您将其加入团队或授予其环境访问权限之前没有任何访问权限。", "Portainer 和 Casdoor 中的重定向 URL 必须与人们打开 Portainer 的地址完全一致。"],
    sources: ["Portainer OAuth"],
  },
  prism: {
    description: "浅色页面顶部有一条从您的强调色渐变到青色和薄荷绿的斜置彩色带，白色卡片投下深邃柔和的阴影。仅使用 CSS，因此组织管理员即可安装。",
  },
  proxmox: {
    description: "将 Casdoor 作为 OpenID Connect 领域添加到 Proxmox VE：pveum 命令、重定向 URL、用户名、群组和权限。",
    headline: "Proxmox VE 单点登录",
    summary: "Proxmox VE 可以通过 OpenID Connect 领域对用户进行身份验证。将 Casdoor 作为该领域后，管理员可使用 Casdoor 账号和 MFA 登录 Proxmox Web 界面，Proxmox 权限也会随 Casdoor 群组而定。",
    steps: [
      {
        title: "添加 OpenID Connect 领域",
        text: "在 Proxmox VE 节点上运行此命令，或在 **数据中心 → 权限 → 领域 → 添加 → OpenID Connect 服务器** 下添加该领域。`username` 取自 `preferred_username` 声明，因此用户会显示为 `alice@casdoor`。",
      },
      {
        title: "授予该群组权限",
        text: "Proxmox VE 会将领域名称附加到声明中的群组后面，因此 `pve-admins` 会变为 `pve-admins-casdoor`。为其授予一个角色，例如整个数据中心的管理员权限：",
      },
      {
        title: "登录",
        text: "在 Proxmox VE 登录界面上，选择 **casdoor** 领域并点击 **登录（OpenID 重定向）**；Proxmox 会将您跳转到 Casdoor 并再跳回。",
      },
    ],
    tips: ["由 `--autocreate` 创建的用户在群组或用户 ACL 授予权限之前没有任何权限。", "群组选项在近期的 Proxmox VE 版本中提供；在旧版本上，请省略 `--groups-*` 相关行，改为向用户授予权限。"],
    sources: ["Proxmox VE 用户管理", "pveum 手册"],
  },
  retro: {
    description: "90 年代桌面：青色背景上带标题栏的灰色斜面窗口、凹陷的输入框、选项卡式对话框，以及底部的任务栏。仅使用 CSS，因此组织管理员即可安装。",
  },
  revolut: {
    description: "通过 Revolut Merchant API，在 Revolut 的托管结账页面上，为 Casdoor 的产品和套餐收取银行卡、Apple Pay、Google Pay 和 Revolut Pay 付款。",
    headline: "使用 Revolut 收款",
    summary: "通过 Revolut Business 销售 Casdoor 产品和订阅套餐：付款人在 Revolut 的托管结账页面上使用银行卡、Apple Pay、Google Pay 或 Revolut Pay 付款，Revolut 完成后 Casdoor 会将订单标记为已支付。",
    steps: [
      {
        title: "获取 secret API 密钥",
        text: "在 Revolut Business 账户中按 Revolut 的 **Generate API keys** 指南生成 Merchant API 密钥，并复制 **Secret key**；不需要公钥。如果想先试用，请在 Revolut Business 沙箱中执行相同操作并改为复制沙箱 secret key。",
      },
      {
        title: "从集成市场安装 Revolut",
        text: "在 Casdoor 的 **集成市场** 页面中安装 Revolut，并将 secret key 填入 client secret。Casdoor 会添加一个同名的 **Plugin** 类型支付提供商。",
      },
      {
        title: "测试时使用沙箱",
        text: "在使用沙箱密钥期间，在提供商页面将 **Host** 设为 `sandbox-merchant.revolut.com`；切换到正式密钥后将其清空。",
      },
      {
        title: "将提供商添加到产品",
        text: "编辑产品，将 Revolut 提供商添加到其 **Payment providers**，然后购买一次以确认能进入 Revolut 的结账页面。",
      },
    ],
    tips: ["价格会以产品货币的最小单位（例如分）发送给 Revolut，因此请将产品货币设置为你的 Revolut Business 账户接受的币种。", "Revolut 只会在付款成功后把付款人送回 Casdoor，并拒绝 localhost 或 IP 地址作为返回地址，因此请在带域名的 Casdoor 上测试。"],
    sources: ["Revolut Merchant API 参考", "Revolut：生成 API 密钥"],
  },
  sketch: {
    description: "像在横格笔记本纸上手绘而成：歪歪扭扭的墨水轮廓、手写字体、波浪下划线和马克笔涂色的按钮，整体略微倾斜。它从 Google Fonts 加载 Patrick Hand 字体。组织管理员可以安装。",
  },
  solarized: {
    description: "Solarized Light 配色：温暖的奶油色基调与精准、柔和的色彩，为长时间阅读而设计，默认使用蓝色强调色。仅包含 CSS，因此组织管理员可以安装。",
  },
  split: {
    description: "在登录表单旁放置一块使用你的品牌色、带自定义标题的品牌面板。它会设置侧边面板 HTML，组织管理员可在 Casdoor 4.20.0 及更高版本上安装；在此之前的版本仅全局管理员可以安装。",
  },
  "stripe-identity": {
    description: "使用 Stripe Identity 验证用户的真实身份：用户在 Stripe 的页面上拍摄护照、身份证或驾照并自拍，Casdoor 会将证件号码和姓名与用户资料进行核对。",
    headline: "使用 Stripe Identity 核验真实身份",
    summary: "当用户在其资料页点击验证时，Casdoor 会将其跳转到 Stripe 的页面拍摄护照、身份证或驾照并自拍。用户返回后，Casdoor 会检查 Stripe 是否已核验该证件，并核对证件号码和姓名是否与用户填写的一致，然后将用户标记为已验证。支持 100 多个国家的证件。",
    steps: [
      {
        title: "启用 Stripe Identity",
        text: "在 Stripe Dashboard 中打开 **Identity** 并为账户启用。你可以先用测试模式密钥试用，测试模式不需要真实证件。",
      },
      {
        title: "创建受限密钥",
        text: "在 **Developers → API keys** 下创建一个受限密钥，授予 Identity verification sessions 的 **Write** 和 Identity verification reports 的 **Read** 权限，并允许其访问敏感的核验结果，以便 Casdoor 能够比对证件号码。secret key 也可以使用，但无法读取证件号码，因此只会比对姓名。",
      },
      {
        title: "从集成市场安装 Stripe Identity",
        text: "在 Casdoor 的 **集成市场** 页面中安装 Stripe Identity，并将密钥填入 client secret；client ID 不使用。Casdoor 会添加一个同名的 **Plugin** 类型 ID Verification 提供商。如果用户在尚无任何 ID Verification 提供商时尝试验证，Casdoor 会自动安装它并提醒管理员填写密钥。",
      },
      {
        title: "验证用户",
        text: "将该提供商添加到应用的 **Providers**。用户在资料页填写证件类型、证件号码和真实姓名后点击 **Verify**；Stripe 完成后会返回资料页。",
      },
    ],
    tips: ["Stripe 会为每个完成的核验会话收费，无论是否通过。请查看你所在国家/地区的 Stripe Identity 定价。", "另一种文字系统的姓名（例如中文字符与护照上的拼音姓名）无法比对，因此由证件号码决定结果；如果使用无法读取号码的密钥，这类用户将无法通过验证，系统会提示管理员更换密钥。", "如果用户返回时 Stripe 仍在处理照片，资料页会给出提示；稍后再次点击 Verify 会获取结果而无需重新开始。"],
    sources: ["Stripe Identity：核验会话", "Stripe API：VerificationSession"],
  },
  "tencent-idcard-verification": {
    description: "用腾讯云人脸核身的身份证二要素核验（IdCardVerification）核对用户填写的身份证号和姓名是否一致，用于 Casdoor 的实名认证。",
    headline: "用腾讯云身份证二要素核验做实名认证",
    summary: "用户在 Casdoor 里做实名认证时，插件调腾讯云 IdCardVerification 接口核对身份证号、姓名。一致才通过，不一致时把原因告诉用户。只支持中国居民身份证。",
    steps: [
      {
        title: "开通人脸核身",
        text: "在腾讯云控制台开通 **人脸核身** 服务。核验接口按次计费，开通后确认账户已有资源包或已开通后付费。",
      },
      {
        title: "建 API 密钥",
        text: "在“访问管理 → 用户”里新建一个只用于 API 的子用户，只关联人脸核身（FaceID）的预设策略，再在“API 密钥”里给它建一对 **SecretId** 和 **SecretKey**。不要用主账号密钥。",
      },
      {
        title: "安装插件",
        text: "在 Casdoor 组织的“集成市场”里安装 **腾讯云身份证二要素核验**。核验出错时 Casdoor 也会自动装上它并提醒管理员填写密钥。",
      },
      {
        title: "填写密钥",
        text: "打开新建的 ID Verification 类身份源（类型 Plugin），按下表填写后保存。",
      },
    ],
    tips: ["只支持中国居民身份证，用户的证件类型选了护照、驾照时直接提示不支持，不调接口。", "腾讯云只对“一致”和“不一致”两种结果收费，身份证号或姓名格式不对、证件库没有记录、服务升级、超出每日次数都不收费。", "服务繁忙、超出每日次数、密钥无效这类接口调用失败会作为错误返回，用户可以稍后重试，不算核验不通过。"],
    sources: ["腾讯云人脸核身：身份证二要素核验（IdCardVerification）", "腾讯云 API 3.0：签名方法 v3"],
  },
  "tencent-phone-verification": {
    description: "用腾讯云人脸核身的手机号三要素核验（PhoneVerification）核对用户的手机号、姓名、身份证号在运营商登记的是否一致，用于 Casdoor 的实名认证。",
    headline: "用腾讯云手机号三要素核验做实名认证",
    summary: "用户在 Casdoor 里做实名认证时，插件调腾讯云 PhoneVerification 接口核对身份证号、姓名和手机号。一致才通过，不一致时把原因告诉用户。只支持中国居民身份证。",
    steps: [
      {
        title: "开通人脸核身",
        text: "在腾讯云控制台开通 **人脸核身** 服务。核验接口按次计费，开通后确认账户已有资源包或已开通后付费。",
      },
      {
        title: "建 API 密钥",
        text: "在“访问管理 → 用户”里新建一个只用于 API 的子用户，只关联人脸核身（FaceID）的预设策略，再在“API 密钥”里给它建一对 **SecretId** 和 **SecretKey**。不要用主账号密钥。",
      },
      {
        title: "安装插件",
        text: "在 Casdoor 组织的“集成市场”里安装 **腾讯云手机号三要素核验**。核验出错时 Casdoor 也会自动装上它并提醒管理员填写密钥。",
      },
      {
        title: "填写密钥",
        text: "打开新建的 ID Verification 类身份源（类型 Plugin），按下表填写后保存。",
      },
    ],
    tips: ["只支持中国居民身份证，用户的证件类型选了护照、驾照时直接提示不支持，不调接口。", "腾讯云只对“一致”和“不一致”两种结果收费，号码、证件号、姓名不合法，没有记录，服务繁忙，超出每日次数，暂不支持的号段都不收费。", "服务繁忙、超出每日次数、密钥无效这类接口调用失败会作为错误返回，用户可以稍后重试，不算核验不通过。"],
    sources: ["腾讯云人脸核身：手机号三要素核验（PhoneVerification）", "腾讯云 API 3.0：签名方法 v3"],
  },
  terminal: {
    description: "一块老式荧光屏：发光的等宽字体文字、带轻微闪烁的扫描线、闪烁的提示符，以及看起来像 shell 的输入框。仅包含 CSS，因此组织管理员可以安装。",
  },
  vaultwarden: {
    description: "通过 OpenID Connect 开启 Vaultwarden 使用 Casdoor 的单点登录：SSO_* 设置、重定向 URI，以及邮箱验证检查。",
    headline: "Vaultwarden 单点登录",
    summary: "自 1.35.0 版起，Vaultwarden 可以通过 OpenID Connect 提供商让用户登录。配合 Casdoor，你的团队可以使用与其他地方相同的账号和 MFA 登录密码管理器。",
    steps: [
      {
        title: "配置 Vaultwarden",
        text: "在 Vaultwarden 1.35.0 或更高版本上设置这些环境变量，例如在 Docker Compose 中设置，然后重启。Vaultwarden 会根据 `DOMAIN` 构建重定向 URI。",
      },
      {
        title: "登录",
        text: "用户现在可以在 Vaultwarden 登录页选择单点登录，在 Casdoor 登录，然后解锁其密码库。待所有人都切换后，添加 `SSO_ONLY: \"true\"` 以关闭邮箱加密码登录。",
      },
    ],
    tips: ["`SSO_AUTHORITY` 必须与 `{{casdoorUrl}}/.well-known/openid-configuration` 中的 `issuer` 完全一致，且末尾不要带斜杠。", "如果用户的 ID token 显示 `email_verified: false`，Vaultwarden 会拒绝为其注册。用户通过验证码或 magic link 确认邮箱后（例如在注册时），Casdoor 会将该邮箱标记为已验证。", "Bitwarden 移动应用自 2026.1.0 版起支持 Vaultwarden SSO。"],
    sources: ["Vaultwarden SSO wiki", "Vaultwarden 发布记录"],
  },
  vonage: {
    description: "通过 Vonage SMS API（原 Nexmo）以短信方式发送注册、登录和 MFA 验证码。",
    headline: "使用 Vonage 发送验证码",
    summary: "使用你的 Vonage 账户发送 Casdoor 在用户注册、验证码登录、重置密码或将短信作为第二因素时发出的验证码。Casdoor 通过 Vonage SMS API 发送每条消息，并在消息被拒绝时报告 Vonage 的错误。",
    steps: [
      {
        title: "获取 API key 和 secret",
        text: "登录 Vonage API Dashboard，复制仪表盘顶部显示的 **API key** 和 **API secret**。",
      },
      {
        title: "从集成市场安装 Vonage",
        text: "在 Casdoor 的 **集成市场** 页面中安装 Vonage，将 API key 填入 client ID，将 API secret 填入 client secret。Casdoor 会添加一个同名的 **Plugin** 类型 SMS 提供商。",
      },
      {
        title: "设置发送方和短信内容",
        text: "在提供商页面将 **Sign Name** 设为发送方：可以是你从 Vonage 租用的号码，或在目的国家/地区允许时最多 11 位字母和数字的字母数字发送方 ID。**Template code** 是消息文本，用 `%s` 表示验证码的位置；留空则使用下面的默认值。",
      },
      {
        title: "发送测试消息",
        text: "在提供商页面的 **SMS Test** 旁输入你自己的手机号并发送一条测试消息，然后将该提供商添加到应用的 **Providers**，并配置所需规则，例如注册、登录或 MFA。",
      },
    ],
    tips: ["试用版 Vonage 账户只能向你在仪表盘中添加的测试号码发送；充值后才能向任意号码发送。", "一些国家/地区（如美国和加拿大）不接受字母数字发送方 ID，还有一些要求先注册发送方或模板。在向这些地区发送前，请查看 Vonage 的国家/地区功能说明。", "包含 GSM 字母表以外字符（例如中文或 emoji）的短信会以 unicode 发送，每条消息可容纳的字符会更少。"],
    sources: ["Vonage SMS API 参考", "Vonage SMS API 概览"],
  },
  waves: {
    description: "友好而圆润：三层你所选颜色的波浪沿浅色页面底部滚动，柔和的白色卡片下有药丸形输入框和圆润字体。波浪由 CSS 本身绘制；Nunito 字体来自 Google Fonts。组织管理员可以安装。",
  },
  zitadel: {
    description: "让用户通过 OpenID Connect 使用其 ZITADEL 账号登录 Casdoor：提供商设置，以及要在 ZITADEL Console 中创建的 Web 应用。",
    headline: "使用 ZITADEL 登录 Casdoor",
    summary: "将 ZITADEL（自托管或 ZITADEL Cloud）作为 OpenID Connect 提供商添加到 Casdoor，用户即可使用其 ZITADEL 账号登录你的 Casdoor 应用。",
    steps: [
      {
        title: "创建 Web 应用",
        text: "在 ZITADEL Console 中，打开该应用所属的项目（或新建一个），点击其应用列表下的 **New**，然后选择 **Web**。",
      },
      {
        title: "选择 Code 并添加重定向 URI",
        text: "选择 **Code** 认证方式：Casdoor 会使用 HTTP Basic 认证发送 client secret，这正是 Code 所期望的。然后添加重定向 URI：",
      },
      {
        title: "复制凭据",
        text: "创建应用。ZITADEL 只会显示一次 **Client ID** 和 **Client Secret**，请立即复制两者。",
      },
    ],
    tips: ["ZITADEL 的 `preferred_username` 是登录名，例如 `alice@acme.zitadel.cloud`，Casdoor 会将其用作新用户的用户名。如需使用其他值，请在 Casdoor 中为 `username` 设置用户映射。", "ZITADEL 仅在 Development 模式下接受纯 http 重定向 URI，因此 Casdoor 应使用 https。"],
    sources: ["ZITADEL OIDC 端点", "ZITADEL claims", "ZITADEL 应用"],
  },
};
