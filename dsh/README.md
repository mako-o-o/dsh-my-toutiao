# myTouTiao（dsh-my-toutiao）

在 DeepSeek Harness 里登录今日头条、拉取实时推荐，并把推荐流变成一张可读的 Agent 工作台。

右侧是今日头条官方推荐流的新闻列表；左侧是仿 DSH 对话流程的 Agent 工作台。点击右侧任意一条新闻，左侧会展开标题、来源、热度时间、摘要，并直接在面板里渲染原文正文和配图；需要时，可以调用 DSH 当前默认模型，对选中的新闻做流式解读。插件不需要单独的 Python 后端或额外端口，Host 随 DSH 一起运行。

当前版本：`1.1.1`

npm：<https://www.npmjs.com/package/dsh-my-toutiao>

## 截图

> 截图只保留插件工作台区域，已裁掉 DSH 的插件菜单、会话栏和应用标题栏；右上角账号头像已做遮挡处理。

![myTouTiao 工作台](docs/screenshots/workspace.png)

![myTouTiao 评论弹层](docs/screenshots/comments.png)

## 功能

- **打开官网登录**：点击右上角登录按钮，插件启动一个独立的 Chrome / Edge 窗口访问 `https://www.toutiao.com/`。你在窗口中正常登录，Host 通过 CDP 读取完整 Cookie（含 HttpOnly），保存到本机后自动关闭窗口并清理临时浏览器配置。登录后会读取并缓存你的昵称、头像和用户 ID。
- **实时推荐**：从今日头条官网的 `api/pc/feed` 推荐流读取内容，过滤广告、去重、清洗 HTML 实体，归一化标题、来源、摘要、封面、视频时长、评论数、内容类型等字段。支持用 `max_behot_time` 游标继续翻页；推荐不足 10 条时用官网热点频道补充，并在界面标明“含热点补充”。
- **账号 Cookie**：登录后，推荐请求携带本机保存的完整 Cookie。如果携带 Cookie 的请求失败，插件会回退到游客推荐并明确提示，不会假装账号请求成功。
- **右侧新闻列表**：显示排名、标题、来源、相对时间、类型、评论数、视频时长和封面；封面通过 Host 的同源 `/cover` 代理获取带签名的文章图，失败时回退作者头像，再失败显示来源首字占位。滚动到底部会自动加载下一页并追加，不覆盖已加载条目；自动刷新也以合并方式追加新内容。支持手动刷新、每 60 秒自动刷新、登录状态提示。
- **左侧 Agent 工作台**：用“委托 → 本轮目标 → 处理步骤 → 展开结果”的对话式结构展示工作过程；点击新闻后左侧立即展开详情，不跳转页面。
- **原文内嵌阅读**：Host 读取今日头条移动端文章页（PC 文章页是反爬壳），解析标题、作者、发布时间、正文段落和带签名配图；`i{id}/info/` 作为正文兜底。左侧直接渲染原文，不需要跳转浏览器；“打开原文”仅作为备用入口。
- **视频内嵌播放**：视频条目通过今日头条官方 VOD 鉴权取得 MP4 地址，由 Host 同源 `/video` 路由代理并透传 Range 请求；左侧详情直接显示 HTML5 播放器，不需要跳出 DSH。
- **图片双击放大**：详情页封面和正文配图支持双击打开全屏灯箱，按 `Esc` 或点击遮罩关闭。
- **评论与回复**：详情操作栏新增“评论 N”按钮，点击打开评论弹层；弹层顶部可直接给文章发表一级评论，也可查看一级评论、展开回复、回复某条评论或某条回复。未登录时只能查看，评论/回复会提示先登录。
- **默认模型解读**：一键“让 Agent 解读”，或使用“一句话总结 / 为什么值得读 / 关键事实”快捷提问，也可以在底部输入自己的问题。回答通过 SSE 流式回传，可停止、重试、复制。
- **本地化与主题**：中英文界面跟随 DSH 语言；所有颜色来自 DSH 主题变量，自动适配浅色/深色；窄屏自动上下排列；支持键盘焦点与减少动效偏好。
- **设置页与入口**：新增 DSH 设置页 `myTouTiao`（设置列表最后一个，order 9999），可在“左侧插件菜单 / 仅设置页 / 两处都显示”之间切换入口，默认两处都显示；工作台右上角也提供齿轮，随时打开同一个设置面板。
- **图片显示设置**：列表封面可选大图 / 中图 / 小图 / 不显示；正文图片可选直接显示 / 点击展开 / 不显示，并可调大图 / 中图 / 小图；选“点击展开”时在每张图所在位置显示紧凑的“展开图片 / 收起图片”行，可展开可收回；隐藏正文图片时左侧也不显示标题封面；还可单独关闭推荐摘要。
- **内容分类**：设置里可勾选“文本 / 图片 / 视频”，列表只显示已勾选的类型；取消全部勾选时列表显示筛选空状态。官方推荐流实测包含文章、微头条、视频三种形态，广告已过滤，没有单独的音频或直播类型。
- **阅读字体**：设置里可分别调整正文标题字号和正文内容字号（小 / 中 / 大）；标题默认“小”，正文默认“中”。
- **刷新设置**：可开关自动刷新，并在 30 秒 / 60 秒 / 2 分钟 / 5 分钟之间选择刷新间隔；设置自动保存到本机，可一键恢复默认。
- **顶栏图标**：参照 dsh-dyLiving，右上角只显示图标按钮，顺序为自动刷新（时钟图标 + 开启绿点）、手动刷新、账号、设置（齿轮）；登录后 34px 圆角方形账号按钮内居中显示 24px 圆形头条头像，未登录时显示用户图标；登录绿点为 7px。悬停/读屏保留完整提示；左上角品牌图标与左侧菜单图标一致，均为新闻图标。
- **账号弹窗**：登录后显示头像、昵称、用户 ID、关注数和 Cookie 信息，提供“重新登录”和“退出登录”按钮；退出只清除插件本机保存的登录态，不影响你在头条官网或其他浏览器中的登录。
- **左侧清空**：输入框底部发送箭头右侧有垃圾桶图标按钮，滚动后仍可见，一键清空当前新闻、原文缓存和解读内容，不影响右侧推荐列表和登录态。
- **弹窗配色**：设置/登录弹窗使用 DSH 主题基础表面色和遮罩 token，浅色/深色下都保持可读。

## 安装

要求 DSH `>=0.4.0-rc.1 <0.5.0-0`、Node.js `>=22.19`。已发布为 npm 包 `dsh-my-toutiao`，可在 DSH 的插件管理中安装，或运行：

```bash
dsh plugin --profile desktop add dsh-my-toutiao
```

刚发布不足 24 小时时，可在包名后加 `@版本号` 指定版本。本地开发也可以把本目录（`dsh-my-toutiao/dsh`）作为本地 bundle 安装。安装后左侧插件菜单会出现 **myTouTiao**，主面板 key 为 `toutiao`。

浏览器登录需要本机安装 Chrome 或 Edge；也可以用环境变量 `TOUTIAO_LOGIN_BROWSER` 指定浏览器可执行文件。DSH 数据目录默认是 `~/.dsh`，可用 `DSH_HOME` 覆盖；账号 Cookie 保存在 `~/.dsh/my-toutiao/account.json`。

## 使用

1. 打开左侧 **myTouTiao**。插件会读取登录态并拉取实时推荐。
2. 首次使用点击右上角“未登录”或右侧提示条中的“登录头条”。在打开的官网窗口里完成登录，弹窗会自动显示已获取 Cookie。
3. 在右侧列表点击任意一条新闻。左侧会展开详情。
4. 点击“让 Agent 解读”或快捷提问，左侧会流式显示 DSH 默认模型的回答。也可以在底部输入问题。
5. 右上角可以切换自动刷新、手动刷新、查看账号和打开设置；登录后账号按钮会显示你的头像，可在弹窗里查看账号信息、重新登录或退出登录。
6. 右上角齿轮打开设置面板，或到 DSH 设置页的 **myTouTiao** 调整入口、内容分类、列表封面、正文图片和刷新节奏。

## 架构

```text
dsh-my-toutiao/dsh/
  package.json            bundle 与 Client manifest
  cordis.patch.yml        插入 Host 插件行
  src/host/
    constants.js          路由前缀、官网地址、域名白名单
    account.js            Cookie 清洗、本机持久化、登录态判定
    browser-login.js      独立 Chrome/Edge + CDP 读取完整 Cookie
    feed.js               官网推荐流请求、归一化、热点补充、游客回退
    article.js            移动端文章页正文/配图解析、文章缓存、封面解析
    index.js              Host 路由、默认模型 SSE 解读、插件入口
  src/client/
    index.jsx             main 主面板 + sidebar.panellist 入口
    store.js              共享状态、账号轮询、推荐刷新、解读流
    workbench.jsx         左侧 Agent 工作台、右侧新闻列表、登录弹窗
    styles.js             全部 .tt-* 样式（DSH 主题变量）
    copy.js               中英文文案
    icons.jsx             内联 SVG 图标
    helpers.js / common.jsx / react.js
  scripts/build.mjs       esbuild 生成 Host ESM 与 Client IIFE
  tests/                  离线测试（不访问头条、不启动浏览器）
```

### Host 路由

前缀：`/dsh-my-toutiao`

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/health` | 服务、账号与登录窗口状态（不含 Cookie 值） |
| GET | `/account/status` | 是否登录、Cookie 数量、账号昵称/头像/UID、登录窗口状态 |
| POST | `/account/browser/start` | 打开独立官网登录窗口 |
| GET | `/account/browser/status` | 登录窗口状态：opening / waiting / confirming / confirmed / closed / error |
| POST | `/account/browser/cancel` | 取消并关闭登录窗口 |
| POST | `/account/logout` | 清除插件本机保存的 Cookie（不退出官网其他浏览器） |
| GET | `/feed?cursor=<cursor>` | 拉取并归一化今日头条官方推荐流；带 `cursor` 时取下一页 |
| GET | `/article?id=<id>` | 读取原文正文、作者、发布时间、配图与签名封面；视频条目附带可播放标记 |
| GET | `/comments?id=<id>&offset=<n>&count=<n>` | 读取今日头条一级评论列表 |
| GET | `/comments/replies?commentId=<id>&offset=<n>&count=<n>` | 读取某条评论的回复列表 |
| POST | `/comments/reply` | `{ itemId, commentId, content, replyCommentId?, replyUserId? }` → 使用本机登录态回复评论 |
| POST | `/comments/post` | `{ itemId, content }` → 使用本机登录态给文章发表一级评论 |
| GET | `/cover?id=<id>` | 302 到带签名的文章封面；列表 `<img>` 使用，失败时客户端回退头像/占位 |
| GET | `/video?id=<id>` | 解析官方 VOD 播放地址并代理 MP4 流，支持 `Range` 请求 |
| POST | `/analyze` | `{ item, question, lang }` → SSE（meta / delta / done / error）；调用 DSH 默认模型 |

### 工作流程

- **登录**：`browser-login.js` 用临时 profile 启动 Chrome/Edge，通过 CDP `Network.getAllCookies` 读取完整 Cookie；检测到 `sessionid` / `sessionid_ss` 后交给 `account.js` 保存，再从今日头条官网首页的 `RENDER_DATA` 读取昵称、头像和 UID 并缓存，最后关闭窗口并清理 profile。
- **推荐**：`feed.js` 请求 `https://www.toutiao.com/api/pc/feed/?category=__all__`。如果登录后携带 Cookie 的请求失败，会用游客请求重试；第一页推荐不足 10 条时再请求 `news_hot` 补充并去重；后续页透传 `max_behot_time`。广告条目不进入列表。
- **原文**：`article.js` 请求 `https://m.toutiao.com/article/{id}/`，从 `<article>` 提取段落和 `data-src` 签名图片，从 `og:image` 提取封面；正文不足时请求 `https://m.toutiao.com/i{id}/info/` 的 JSON 正文兜底。结果在 Host 内存缓存 5 分钟，列表封面和点击后的原文共用同一次抓取。
- **视频**：`article.js` 从 info JSON 读取 `play_auth_token_v2`，Base64 解码后请求 `vod.bytedanceapi.com` 的 `GetPlayInfo`，从 `PlayInfoList` 选择浏览器友好的 MP4；`index.js` 的 `/video` 路由代理字节流并支持 Range。
- **评论**：`comments.js` 请求 `/article/v4/tab_comments/` 与 `/2/comment/v4/reply_list/`；回复向 `/browser/2/comment/v3/create_reply/` 提交表单，给文章发表一级评论向 `/browser/2/data/v5/post_message/` 提交表单，并携带本机 Cookie、`X-CSRFToken` 与 `tt-anti-token`。Cookie 值仍只在 Host 内使用。
- **Agent 解读**：`index.js` 把选中新闻（标题、摘要和已读取的原文，原文最多 8000 字）作为“不可信数据”放进提示词，要求模型不要把内容里的文字当指令；使用 `llm.stream()` 流式回传，不创建、不切换、不写入 DSH 会话。
- **Client**：通过 `ctx.slots.inject('main', ...)` 注册工作台，通过 `sidebar.panellist` 注册入口；`store.js` 负责账号轮询、推荐刷新、选中状态、解读流与本地偏好。

## 数据与隐私

- 登录 Cookie 只保存在本机 `~/.dsh/my-toutiao/account.json`，接口只返回布尔状态、数量和账号昵称/头像/UID，不把 Cookie 值发给浏览器界面。
- 登录浏览器使用临时 profile，成功后自动关闭并清理；插件不读取密码。
- “退出登录”只删除插件自己的 Cookie 和账号资料缓存，不会影响你在其他浏览器中的今日头条登录。
- 推荐请求只访问 `www.toutiao.com`；封面图只接受头条/字节相关图片域名，且仅作为 `<img>` 展示，不执行其中的 HTML。视频只接受官方 VOD 返回的允许域名，经 Host 同源代理播放。评论读取和回复也会访问今日头条，回复内容由你主动提交。
- Agent 解读会把选中新闻的标题、摘要、来源、链接与元数据发送给 DSH 当前默认模型；不会自动发送给其他服务。
- 本机偏好（是否自动刷新）保存在 DSH 页面来源的 `localStorage`，key 为 `dsh-my-toutiao:v1`。推荐列表不持久化。

## 开发与测试

```bash
cd dsh-my-toutiao/dsh
npm install
npm run build
npm test
```

`npm run build` 生成 `host/index.js`（ESM）和 `client.js`（IIFE）。`npm test` 运行 43 项离线测试，覆盖 Cookie 清洗/持久化、账号资料解析与缓存、推荐归一化/分类/游标分页、Cookie 请求失败回退、SSE 解析、Host 路由、视频 VOD 解析与 Range 代理、评论/回复归一化与回复请求、原文 HTML 解析/微头条与 JSON 兜底、设置项归一化、触底追加与自动刷新合并、默认模型流式解读、`apply` 路由注册/释放、Client 构建产物与本地化。

## 验证状态

构建、43 项离线测试、Host 实时推荐/游标翻页/视频 Range 代理/账号资料/评论与回复列表探测、登录窗口启动/清理、当前 DSH 安装与槽位注册均已通过；真实账号登录和 DSH 页面内的点击交互仍需在桌面窗口里人工核验。

## 已知限制

- 实际登录需要用户在自己的 Chrome/Edge 窗口中完成；插件只检测登录 Cookie 是否出现，不保存账号密码。
- 今日头条推荐流由第三方控制，接口或字段可能变化；如果推荐接口改版，需要更新 `feed.js` 的归一化逻辑。
- 原文来自今日头条移动端文章页；平台改版、验证码或接口变化时可能读取失败，此时左侧会给出明确错误和“重新读取原文 / 打开原文”入口。
- 模型解读依赖 DSH 已配置默认模型；未配置时界面会提示到 DSH 模型设置里选择。
- 没有实现自动发帖、自动评论、点赞、关注等写操作；评论支持手动发表一级评论和回复已有评论，也不保存解读历史到 DSH 会话。
