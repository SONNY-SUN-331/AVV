# ARVVEV 官网搭建规格书
## Website Design & Build Specification — PSD Artboards · Bilingual Content · Front-end Handoff

| 项目 | 内容 |
|---|---|
| 文档版本 | v1.0 |
| 日期 | 2026-11-24 |
| 来源 | 《ARVVEV Bilingual Brand Strategy》Concept V1.0 · November 2026 |
| 用途 | ① 设计师据此产出 PSD / Figma 视觉稿　② 建站与前端据此开发　③ 品牌方据此准备内容 |
| 前台语言 | 挪威语（主）· 英语（副） |
| 文档语言 | 中文说明 + 挪/英成品文案 |
| 状态 | 可执行草案（概念阶段，含待确认项） |

> **这份文档是什么**：把品牌战略里与「网站」相关的部分抽出来，重组成能直接开工的建站规格，并补齐原文档没有的页面结构、设计系统、PSD 图层规范、双语文案、SEO 与技术清单。原文中的名称、纹样出处、价格、成本、合规要求均为待验证假设，本文沿用并标注。
>
> **这份文档不是什么**：不是 Photoshop 源文件，也不是已经验证过的商业计划。它给设计师的是一张张画板的「施工图」，给开发的是可验收的「规格」。
>
> **视觉与交互方向**：见 [v2.0《ARVVEV 视觉方向与 PSD 执行手册》](ARVVEV_视觉方向与PSD执行手册_v2.0.md)；本册继续作为技术、合规、SEO 与验收依据。

### 怎么用

| 角色 | 先读 | 再读 |
|---|---|---|
| 设计师 | 第 3 章 设计系统 | 第 4 章 PSD 规范 → 第 5 章页面详规 → 附录 B |
| 建站 / 前端 | 第 2 章 信息架构 | 第 3、7、8 章 → 附录 A |
| 品牌 / 内容 | 第 1.5 合规红线 | 第 6 章文案 → 第 9 章内容清单 |
| 决策人 | 0.5 待定决策 | 第 12 章风险 |

---

## 0. 速览

### 0.1 一句话

一个以挪威窄幅织带（båndveving）为文化起点、用当代设计把传统纹样做成日常配饰的品牌官网；首发市场 Arendal / Agder，首发系列 Agder Collection。

### 0.2 网站必须完成的 5 件事

| # | 任务 | 对应设计手段 |
|---|---|---|
| 1 | 3 秒内说清「这是什么、为什么特别」 | 全屏 Hero + 一句主张 + 一张织带细节大图 |
| 2 | 让「文化出处」可信，而不是装饰性讲故事 | 每个产品页固定「纹样档案」模块；Heritage 页可追溯 |
| 3 | 让 299–899 NOK 的价格显得合理 | 材质 / 工艺 / 耐用性前置；弱化促销；不做折扣视觉 |
| 4 | 完成首单 | 清晰的系列入口、快速加购、Vipps / Klarna、运费与退换透明 |
| 5 | 为寄售与批发合作提供「可转发的门面」 | About / Craft & Responsibility / 媒体素材 |

### 0.3 成功指标（上线 90 天）

| 指标 | 目标 | 说明 |
|---|---|---|
| 加购率 | ≥ 8% | 以产品页访问为分母 |
| 转化率 | 1.0–1.8% | 新品牌 + 小众品类，先看趋势 |
| 邮件订阅率 | ≥ 4% | 以首页 / 文章页访问为分母 |
| 产品页停留 | ≥ 90 秒 | 故事型页面 |
| 首页跳出率 | ≤ 55% | 移动端单独看 |
| 寄售咨询 | ≥ 10 家 | 通过 Contact / Wholesale 表单 |

> 以上为内部建议目标，不是行业基准。

### 0.4 本期范围

**做**：品牌官网 + 电商（DTC）+ 内容页 + 法务页 + 挪英双语。

**不做**：中文前台、会员积分、APP、复杂 ERP、B2B 批发后台（先用表单 + 人工报价）。

### 0.5 必须先定的 8 个决策

| # | 决策 | 选项 | 影响 | 建议 |
|---|---|---|---|---|
| D1 | 域名 | arvvev.no / arvvev.com | .no 需挪威组织号；.com 更易先注册 | 先 .com，站稳后补 .no |
| D2 | 建站平台 | Shopify / Webflow+Shopify / WooCommerce | 影响预算、双语、结账 | Shopify（本期最稳） |
| D3 | 前台语言 | 挪+英 / 挪+英+中 | 中文增加维护成本 | 首发挪+英，中文做品牌册 |
| D4 | 首发 SKU 数 | 3 / 6 / 9 | 影响首页陈列与拍摄成本 | 3 款 × 2 配色 = 6 SKU |
| D5 | 价格 | 沿用 299–899 测试区间 | 影响定位与礼物场景 | 先按区间中位定价，打样后核算 |
| D6 | 生产地披露 | 挪威 / 海外 / 混合 | 影响文案与信任 | 每 SKU 单独字段，不模糊 |
| D7 | 摄影 | 自拍 / 外包 | 决定视觉上限 | 外包 1 天 + 自拍日常素材 |
| D8 | 结账货币 | NOK / NOK+EUR | 影响游客转化 | 首发 NOK，二期加 EUR |

---

## 1. 从品牌战略到网站

只保留会直接影响页面的部分。

### 1.1 品牌内核

- **名称**：ARVVEV = Arv（传承）+ Vev（织造）。
- **主张**：Tradition, Woven into Everyday Life. / 让传统融入日常。
- **定位**：中高端、设计导向、文化驱动的日常配饰品牌（premium-accessible）。
- **差异点**：不是廉价民族风纪念品，而是「现代北欧极简 × 传统织造」。
- **价值顺序**：先是一件值得买、值得戴的配饰，其次才是一段文化故事。这句话决定首页的叙事顺序——产品在前，文化在后。

### 1.2 语气（Tone of Voice）

| 要 | 不要 |
|---|---|
| 克制、具体、可验证 | 宏大、煽情、空泛 |
| 说清「哪里的纹样、谁织的、什么材料」 | 「神秘古老的北欧力量」式营销 |
| 短句，名词与动词为主 | 堆形容词、感叹号 |
| 承认不确定（「我们仍在核实」） | 假装权威、假装百年历史 |
| 让工艺人出场、署名 | 把文化当背景板 |

### 1.3 人群 → 页面任务

| 人群 | 他们来的目的 | 页面必须回答 |
|---|---|---|
| 挪威本地消费者 | 找有本土认同的设计品 | 这是不是「我们的」文化？谁做的？ |
| 游客 | 找不像机场纪念品的礼物 | 好带吗？有故事卡吗？能退税吗？ |
| 设计 / 手工艺爱好者 | 看工艺与材料 | 怎么织的？什么纱线？ |
| 年轻时尚人群 | 看好不好搭 | 上身效果、尺寸、配色 |
| 送礼者 | 找 300–600 NOK 的体面礼物 | 包装、贺卡、配送时间 |

### 1.4 产品与价格（原文假设，待验证）

| 系列 | 形式 | 价格测试区间 | 上线批次 |
|---|---|---|---|
| Woven Bracelet | 8–10 mm 窄织带手链 | NOK 299–449 | 第一批 |
| Bag Charm & Key Strap | 约 25 mm 包饰 / 钥匙带 | NOK 349–549 | 第一批 |
| Watch Strap | 传统纹样表带 | NOK 549–899 | 第二批（需测试） |
| Limited Artisan Editions | 工艺人合作限量 | 待定 | 后续 |

### 1.5 合规红线（写进文案规范）

- 未核实前，不得写「Made in Norway / Håndlaget i Norge」。
- 不得把某地区传统纹样注册为品牌永久标志，也不得声称拥有传统纹样。
- 必须区分：Norwegian design / Norwegian cultural inspiration / Norwegian production / international production。
- 价格必须含 25% MVA 说明；跨境销售另算。
- 传统纹样与当代工艺人原创作品不得混用；合作需署名、授权、报酬。

### 1.6 战略章节 → 网站落点（可追溯）

| 原文章节 | 网站落点 |
|---|---|
| 01 品牌概述 | 首页 Hero + About |
| 02 愿景、使命与价值观 | About 的价值观板块 |
| 03 品牌文化基础 | Heritage + PDP 纹样故事 |
| 04 定位与目标消费者 | 首页主张 + Gift Guide |
| 05 产品与系列规划 | Shop + PDP |
| 06 品牌形象与视觉体系 | 第 3 章设计系统 |
| 07 市场进入策略 | Contact / Wholesale + 页脚渠道说明 |
| 08 生产与文化合作原则 | Craft & Responsibility |
| 09 商业模式与定价 | PDP 价格 + 配送 / 税费页 |
| 10 首个 90 天行动计划 | 第 10 章排期 |
| 11 预算与风险 | 第 12 章风险 |
| 12 长期发展蓝图 | About 时间线 |
| 13 品牌宣言 | 首页 Manifesto + 页脚引语 |

---

## 2. 信息架构

### 2.1 站点地图

```text
arvvev.[no|com]/
├── /                          Home
├── /kolleksjonen              Shop all
│   └── /kolleksjoner/agder    Agder Collection
├── /produkter/{handle}        Product detail
├── /var-historie              Heritage（文化基础）
├── /handverk-ansvar           Craft & Responsibility
├── /om-oss                    About
├── /journal                   Journal index
│   └── /journal/{slug}        Article
├── /gaver                     Gift guide
├── /kurv                      Cart
├── /kasse                     Checkout
├── /kontakt                   Contact + Wholesale
├── /faq
├── /frakt-og-levering
├── /angrerett                 Returns / right of withdrawal
├── /personvern                Privacy
├── /vilkar                    Terms
├── /sok?q=                    Search
├── /404
└── /en/…                      English mirror
```

### 2.2 语言与 URL

| 项 | 方案 |
|---|---|
| 主语言 | Norsk bokmål，根路径 `/` |
| 副语言 | English，`/en/` 子目录 |
| 中文 | 本期不做前台；中文内容留在品牌册与内部 |
| 实现 | Shopify Markets + Translate & Adapt，或 Webflow 本地化 |
| hreflang | `nb-NO` ↔ `en`，互相指向，`x-default` 指向挪语 |
| 语言切换 | Header 右上，显示 `NO / EN`；不自动跳转（尊重用户与 SEO） |

### 2.3 导航

**Header（桌面）**

`Shop ▾　|　Historien ▾　|　Gaver　|　Journal　　——　　Søk　Konto　Kurv (0)`

- Shop ▾：Agder-kolleksjonen / Armbånd / Bagasjetag & nøkkelstropper / Klokkeremmer / Kommer snart
- Historien ▾：Vår historie / Båndveving / Håndverk & ansvar

**Header（移动）**

`☰　|　ARVVEV　|　⌕　Kurv`

抽屉内：大字号分类 + 底部语言切换 + Instagram。

**Footer 四栏**

1. **Handle**：Agder-kolleksjonen、Armbånd、Bagasjetag、Klokkeremmer、Gaver
2. **Om**：Vår historie、Håndverk & ansvar、Journal、Presse
3. **Hjelp**：Frakt & levering、Angrerett、Størrelsesguide、FAQ、Kontakt
4. **Nyhetsbrev** + 社交 + 支付标识 + `© 2027 ARVVEV · Org.nr. [待填]`

### 2.4 三条核心路径

1. 广告 / Instagram → 首页 → Agder 系列 → 产品页 → 加购 → 结账（≤ 5 步）。
2. 搜索「gave norsk håndverk」→ 礼品指南 → 产品页 → 加购。
3. 门店 / 博物馆扫码 → 产品文化页 → 品牌故事 → 订阅或购买。

### 2.5 页面优先级

| 级别 | 页面 |
|---|---|
| P0（首发必须有） | 首页、Shop、PDP、Cart、Checkout、About、Contact、FAQ、Frakt/Retur、Privacy、Terms、404 |
| P1（首发后 30 天） | Heritage、Craft & Responsibility、Gift guide、Search |
| P2（3 个月内） | Journal、Press / Stockist、独立尺寸指南页 |

---

## 3. 设计系统

### 3.1 五条设计原则

1. **留白即品质**：宁可少一个模块，不要多一条促销横幅。
2. **织物是主角**：图像优先拍纹理、经纬、边缘、手感，而不是摆拍。
3. **一种强调色**：森林绿用于链接与按钮；砖红只用于极小面积（≤5%）。
4. **编辑感排版**：大衬线标题 + 小号无衬线正文 + 大量行距，像一本册子，而不是商城。
5. **克制的动效**：只做淡入与 ≤24px 位移，400–600ms；不做视差炫技。

### 3.2 色彩

| Token | HEX | 用途 | 占比 |
|---|---|---|---|
| `--ivory` | #F6F1E7 | 主背景 | 60% |
| `--paper` | #FBF8F1 | 卡片 / 表单底 | 15% |
| `--linen` | #E4D9C6 | 分区背景、分隔 | 10% |
| `--charcoal` | #2A2925 | 主文字、页脚 | 10% |
| `--stone` | #8A8377 | 次级文字 | 3% |
| `--forest` | #33473A | 链接、主按钮、成功态 | 1.5% |
| `--brick` | #8C3B2E | 强调、限量标签、错误 | 0.5% |
| `--wool` | #C9B49A | 图形、悬停底 | — |

文字对比度：

| 组合 | 比值 | 判定 |
|---|---|---|
| charcoal / ivory | ≈ 13:1 | ✅ 正文可用 |
| forest / ivory | ≈ 8.9:1 | ✅ 正文可用 |
| ivory / forest | ≈ 8.9:1 | ✅ 按钮可用 |
| brick / ivory | ≈ 5.6:1 | ✅ 正文可用 |
| stone / ivory | ≈ 3.4:1 | ⚠️ 仅 ≥18px 或非关键信息 |

规则：正文永不用 stone；按钮永不用「砖红底 + 炭灰字」。

### 3.3 字体

| 角色 | 字体 | 备选 | 说明 |
|---|---|---|---|
| Display 衬线 | **Fraunces**（Soft，opsz 72） | Cormorant Garamond | 有当代感、不纯复古；支持 æøå |
| 正文 / UI | **Inter** | Instrument Sans | 中性、屏幕可读 |
| 价格 / 数字 | Inter tabular | — | 数字对齐 |

字号阶梯：

| Token | Desktop | Mobile | 行高 | 用途 |
|---|---|---|---|---|
| display-xl | 88 | 52 | 0.95 | 首页 Hero |
| display-l | 64 | 40 | 1.0 | 页面主标题 |
| display-m | 44 | 32 | 1.05 | 区块标题 |
| heading | 28 | 24 | 1.2 | 卡片标题 |
| body-l | 18 | 17 | 1.65 | 导语 |
| body | 16 | 16 | 1.7 | 正文 |
| small | 13 | 13 | 1.5 | 注释、法务 |
| label | 11 | 11 | 1.4 | 全大写 + 0.12em 字距 |

中文（内部文档 / 未来版本）：思源宋体 + 思源黑体，行高 1.8。

> Fraunces 与 Inter 均为 OFL 开源字体，可自托管；上线前做 latin + latin-ext 子集化。

### 3.4 网格与间距

| 断点 | 画布 | 内容宽 | 列 | 槽 | 边距 |
|---|---|---|---|---|---|
| Desktop XL | 1440 | 1280 | 12 | 24 | 80 |
| Desktop | 1280 | 1120 | 12 | 24 | 80 |
| Tablet | 768 | 688 | 8 | 20 | 40 |
| Mobile | 390 | 358 | 4 | 16 | 16 |

- 间距基数 8：`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 / 160`。
- 区块垂直节奏：桌面 128，平板 96，手机 72（Hero 与页脚除外）。
- 圆角：图片 2px（近乎直角，编辑感）；按钮 0；输入框 0；标签 0。
- 描边：`1px rgba(42,41,37,.14)`。
- 阴影：仅用于浮层 `0 12px 40px rgba(42,41,37,.10)`。

### 3.5 组件清单

| 组件 | 规格 | 状态 |
|---|---|---|
| Button / Primary | 高 48，左右 28，forest 底，ivory 字，全大写 11px | default / hover 加深 / loading / disabled |
| Button / Secondary | 1px charcoal 边，透明底 | hover 填 charcoal |
| Button / Text | 1px 下划线，offset 4 | hover 变 forest |
| Header | 高 80（滚动后 64），透明 → ivory + 细线 | top / scrolled / menu-open |
| Product card | 图 4:5，标题 16，价格 14，hover 换第二张图 | default / hover / sold-out / coming-soon |
| Color swatch | 20 圆点，选中 1px 外圈 + 2px 间隙 | default / selected / disabled |
| Accordion | 行高 56，+ / −，可同时展开 | closed / open |
| Quantity | − 44 / 数值 / + 44 | — |
| Tag | 11px 大写，1px 边，透明底 | new / limited / sold-out |
| Newsletter | 单行输入 + 方形按钮 | default / error / success |
| Toast | 底部居中，charcoal 底 | add-to-cart / error |
| Breadcrumb | 12px，`/` 分隔 | — |
| Pagination | 数字 + 上一页 / 下一页 | — |

### 3.6 图像风格

三组素材，三种任务：

| 组 | 比例 | 内容 | 光线 |
|---|---|---|---|
| 产品 | 4:5 | 白 / 象牙背景，单品 + 扣具细节 | 硬光 + 柔和阴影 |
| 工艺 | 3:2 | 手、纱线、织机、半成品 | 侧窗自然光 |
| 场景 | 3:2 或 16:9 | 手腕、包袋、北欧室内 | 自然光、低饱和 |

- 色调：暖白平衡，保留织物纹理，不做高对比时尚大片。
- 禁止：过曝白底、塑料感道具、stock photo 的「维京」符号。
- 每个产品至少 6 张：主图、细节、背面 / 扣具、佩戴、包装、文化卡。

### 3.7 Logo 与纹样

- Logo：抽象经纬交织，单色；数字端最小宽度 96px，印刷端 24mm。
- 安全区：四周 = 字高 × 1。
- 不得把某地区传统纹样做成 Logo 或 favicon。
- favicon：16 / 32 / 180，charcoal 底 + ivory 交织符号。

### 3.8 图标

24×24，1.5px 线，圆角端点。只用必要图标：搜索、账户、购物袋、菜单、关闭、箭头、加 / 减、Instagram。

### 3.9 动效

| 场景 | 效果 | 时长 / 曲线 |
|---|---|---|
| 首屏文字 | 上移 16px + 淡入 | 600ms / cubic-bezier(.2,.6,.2,1) |
| 图片进入 | 淡入 + scale 1.03→1 | 800ms |
| 加购抽屉 | 右侧滑入 | 400ms |
| 悬停 | 透明度 / 位移 2px | 200ms |
| 减弱动效 | `prefers-reduced-motion` 全部关闭 | — |

### 3.10 无障碍

- 正文对比 ≥ 4.5:1，大字 ≥ 3:1。
- 键盘可达：跳转链接、焦点环 2px forest、抽屉焦点锁定。
- 表单用真实 `<label>`，不用 placeholder 代替。
- 图片 alt 写「物 + 纹样 + 场景」，不堆关键词。
- 视频静音自动播放时必须可暂停。

---

## 4. PSD 规范

### 4.1 画板清单

| ID | 页面 | 尺寸 | 优先级 | 备注 |
|---|---|---|---|---|
| A01 | Home / Desktop | 1440 × 6000 | P0 | 含滚动后 Header 状态 |
| A02 | Home / Mobile | 390 × 6400 | P0 | 与 A01 同结构 |
| A03 | Shop / Desktop | 1440 × 3400 | P0 | 含筛选展开、空状态 |
| A04 | Shop / Mobile | 390 × 3600 | P0 | 2 列网格 |
| A05 | PDP / Desktop | 1440 × 3800 | P0 | 含吸底加购 |
| A06 | PDP / Mobile | 390 × 4200 | P0 | 图库滑动 |
| A07 | Cart Drawer | 1440 × 900 | P0 | 浮层 + 遮罩 |
| A08 | Checkout | 1440 × 2400 | P0 | 标注「平台限制」 |
| A09 | Heritage | 1440 × 4400 | P1 | 含纹样档案 |
| A10 | Craft & Responsibility | 1440 × 3400 | P1 | 透明矩阵 |
| A11 | About | 1440 × 3000 | P1 | — |
| A12 | Journal Index | 1440 × 2800 | P2 | — |
| A13 | Journal Article | 1440 × 3800 | P2 | 阅读版式 |
| A14 | Gift Guide | 1440 × 3000 | P1 | 价格分档 |
| A15 | Contact & FAQ | 1440 × 2800 | P0 | 表单 + 手风琴 |
| A16 | Legal / Shipping | 1440 × 2600 | P0 | 长文排版 |
| A17 | 404 / Password | 1440 × 900 | P0 | 两态 |
| A18 | Tablet 关键 3 页 | 768 × 自适应 | P1 | Home / Shop / PDP |
| C01 | Component Sheet | 1440 × 2400 | P0 | 所有组件状态 |
| C02 | Brand & Pattern Sheet | 1440 × 2000 | P0 | Logo、色板、字阶、纹样用法 |

> 画板高度是设计起点，不是最终网页高度；以内容实际高度为准。

### 4.2 画板设置

- 72 ppi，sRGB，8 bit。
- 布局网格：12 列 / 24 槽 / 80 边距；基线网格 8px。
- 移动端安全区：左右 16，底部 34（home indicator）。
- 画板命名：`ARVVEV_{Page}_{Breakpoint}_{Width}`，例：`ARVVEV_Home_Desktop_1440`。
- 交付文件：`ARVVEV_Website_v1.0.psd`（全部页面画板）+ `ARVVEV_Components_v1.0.psd`（组件与品牌页）。

### 4.3 图层结构（每页统一）

```text
ARVVEV_Home_Desktop_1440
├── 00_Global
│   ├── Header_Transparent
│   ├── Header_Scrolled
│   └── Guide_Lines（参考线，导出前隐藏）
├── 01_Hero
│   ├── BG_Image（智能对象）
│   ├── Overlay_Scrim
│   ├── Eyebrow
│   ├── H1
│   ├── Sub
│   └── CTA_Group
├── 02_Manifesto
├── 03_Collection
│   ├── SectionHead
│   └── Grid_3up
│       ├── Card_Bracelet
│       ├── Card_BagCharm
│       └── Card_WatchStrap
├── 04_Heritage
├── 05_Process
├── 06_Pattern
├── 07_Artisan
├── 08_Journal
├── 09_Newsletter
└── 10_Footer
```

命名规则：

- 分组 `NN_Section`；元素 `类型_名称_状态`，如 `Btn_Primary_Default`、`Card_Product_Hover`。
- 文本保留真实文字，不栅格化；段落样式命名与 3.3 完全一致（`display-l`、`body`）。
- 图片一律智能对象；产品图链接到 `assets/products/`。
- 颜色全部用全局色板，命名与 3.2 token 一致。
- 每个画板右上角放一个 `Spec_Note` 文本层：页面目标、断点、待确认项。

### 4.4 切图与导出

| 类型 | 格式 | 尺寸 |
|---|---|---|
| Hero / 场景 | AVIF + WebP（JPG 兜底） | 1920 / 1280 / 768 宽 |
| 产品图 | WebP | 1200×1500（4:5），另出 600 |
| 纹样特写 | WebP | 1600 宽 |
| Logo | SVG + PNG | 透明底 |
| 图标 | SVG sprite | 24 |
| 社交分享 | JPG | 1200×630 |

导出命名：`{page}_{section}_{element}_{width}.{ext}`，全小写、连字符。

### 4.5 设计交付验收

- [ ] 所有文本可编辑、样式已命名
- [ ] 色板与 token 一一对应
- [ ] 每个交互态都有独立图层或画板
- [ ] 移动端与桌面端内容顺序一致
- [ ] 所有图片有来源与版权记录
- [ ] 空状态、加载态、错误态齐全
- [ ] 标注：间距、字号、颜色、图片比例
- [ ] 与第 5 章逐条对照无缺项

---

## 5. 页面详规

每页按「目标 → 模块 → 文案 → 状态 → SEO」写。文案给 **NB（挪威语）/ EN**，中文只作内部说明，不上线。

### 5.1 首页 Home

**目标**：3 秒建立「挪威织造 × 当代配饰」认知；把流量分发给系列与故事；收集邮箱。

| # | 模块 | 高度 | 布局 | 内容 |
|---|---|---|---|---|
| 1 | Announcement bar | 36 | 居中单行 | 新品 / 运费信息，可关闭 |
| 2 | Header | 80 | 左 Logo / 中导航 / 右功能 | 透明叠在 Hero 上 |
| 3 | Hero | 760 | 全幅图 + 左对齐文字（距左 80） | 见下 |
| 4 | Manifesto | 420 | 象牙底，12 列中 8 列居中 | 大衬线两句话 |
| 5 | Agder Collection | 780 | 标题 + 3 列产品卡 | 3 款主推 |
| 6 | Heritage split | 720 | 图 7 列 + 文 5 列 | 纹样出处 |
| 7 | Process | 560 | 4 步横排，数字 01–04 | 研究 → 织 → 完成 → 佩戴 |
| 8 | Pattern spotlight | 680 | 全幅纹样特写 + 3 个标注点 | Typleband 示例 |
| 9 | Artisan quote | 520 | 左肖像 5 列 + 右引语 7 列 | 待补真人 |
| 10 | Journal teaser | 560 | 2 篇 | P2 可先隐藏 |
| 11 | Newsletter | 360 | 居中，最大 560 宽 | 订阅 |
| 12 | Footer | 480 | 4 栏 + 底栏 | — |

**Hero 文案**

| 元素 | Norsk | English |
|---|---|---|
| Eyebrow | AGDER-KOLLEKSJONEN · 2027 | AGDER COLLECTION · 2027 |
| H1 | Tradisjon, vevd inn i hverdagen. | Tradition, woven into everyday life. |
| Sub | Vevde armbånd og tilbehør, laget med respekt for norsk håndverkstradisjon. | Woven bracelets and accessories, made with respect for Norwegian craft tradition. |
| CTA1 | Utforsk kolleksjonen | Explore the collection |
| CTA2 | Les historien | Our story |

- 图：织机上的手部特写，暖光；文字压在暗部，右侧留白。
- 移动端：图片 4:5，文字在下，按钮通栏高 52。

**Manifesto**

> NB：`Vi tror at tradisjon ikke bare hører fortiden til. Et vevd bånd kan bære historien til et sted — og fortsatt høre hjemme i livene vi lever i dag.`
>
> EN：`We believe tradition should not belong only to the past. A woven band can carry the history of a place — and still belong in the lives we live today.`

**Collection 区**

- 标题：`Agder-kolleksjonen` / `The Agder Collection`
- 说明：`Tre mønstre, to farger, én idé: at tradisjon skal brukes.` / `Three patterns, two colourways, one idea: tradition should be worn.`
- 卡片：`Armbånd fra kr 299`、`Bagasjetag fra kr 349`、`Klokkeremme fra kr 549`
- 底部链接：`Se hele kolleksjonen →` / `View the full collection →`

**Heritage split**

- Eyebrow：`FRA AGDER` / `FROM AGDER`
- H2：`Mønstre med en adresse.` / `Patterns with an address.`
- 正文 NB：`Hvert mønster har en opprinnelse. Vi begynner i Agder, med dokumenterte vevtradisjoner og håndverkere som kjenner dem.`
- 正文 EN：`Every pattern has an origin. We begin in Agder, with documented weaving traditions and the artisans who know them.`
- 链接：`Les om båndveving →` / `Read about båndveving →`

**Process**

- 标题：`Fra tråd til hverdag` / `From thread to everyday`
- 步骤：`01 Undersøk`（研究）/ `02 Vev`（织造）/ `03 Fullfør`（整理）/ `04 Bær`（佩戴）
- 每步一句说明，≤ 90 字符。

**Pattern spotlight**

- 标题：`Typleband · Setesdal`
- 说明：`Bomull som renning, ull som innslag. Et dokumentert eksempel på hvordan geometri kan bære en hel bygds historie.`
- 标注：`RENNING`（经线）/ `INNSLAG`（纬线）/ `MØNSTER`（纹样）
- 小字：`Mønsteret er gjengitt med respekt for sin opprinnelse. Kilden er oppgitt i vår mønsterdatabase.`（示例，上线前须核实授权与出处）

**Artisan quote**（占位，需真实授权）

> `Vi arver ikke bare et mønster. Vi arver måten det ble laget på.`
>
> `— [Navn], vever, Agder`

**Newsletter**

- H：`Historier fra vevstolen.` / `Stories from the loom.`
- 说明：`Nye kolleksjoner, mønsterhistorier og invitasjoner — noen få ganger i året.`
- 按钮：`Meld meg på` / `Subscribe`
- 小字：`Ved å melde deg på godtar du personvernerklæringen. Du kan melde deg av når som helst.`

**状态**：图片骨架（linen 底 + 纹样线稿）、Cookie 横幅在底部且不遮挡 Hero CTA、Header 滚动后由透明变 ivory。

**SEO**

- Title：`ARVVEV — Tradisjon, vevd inn i hverdagen`（38 字符）
- Description：`Vevde armbånd, bagasjetag og klokkeremmer inspirert av norsk båndveving. Designet i Norge, laget for hverdagen.`（118 字符）

### 5.2 Shop / 系列页

**目标**：让 6 个 SKU 看起来像 3 个系列；降低选择困难；为售罄与未上线留体面状态。

| # | 模块 | 高度 | 说明 |
|---|---|---|---|
| 1 | 页头 | 320 | Eyebrow `KOLLEKSJON` + H1 + 一句导语 + 右侧 ≤120px 纹样装饰 |
| 2 | 筛选条（吸顶） | 64 | 分类 chips + 排序 + 结果数 |
| 3 | 产品网格 | 自适应 | Desktop 3 列 / Tablet 2 列 / Mobile 2 列，图 4:5 |
| 4 | 系列说明 | 480 | 为什么是 Agder + 链接 Heritage |
| 5 | 服务条 | 120 | 运费 / 退换 / 含税 三点 |
| 6 | Newsletter + Footer | — | 复用全局 |

**产品卡**

- 图（hover 换第二张）
- 标签：`NY` / `BEGRENSET` / `UTSOLGT`
- 标题：`Agder Armband — Typleband`
- 价格：`kr 399,–`
- 副行：`2 farger`
- 移动端不显示快速加购，点卡片进 PDP（避免误触）。

**空状态**：`Ingen produkter i denne kategorien ennå.` + `Se hele kolleksjonen`

**售罄**：图片去饱和 20%，标签 `Utsolgt`，按钮改为 `Varsle meg`（收集邮箱）。

**SEO Title**：`Agder-kolleksjonen — vevde armbånd og tilbehør | ARVVEV`

### 5.3 产品详情 PDP

**目标**：先卖产品，再讲文化；把「贵」解释成「材料 + 工艺 + 耐用」；把「文化」变成可分享的理由。

**桌面布局**

- 左 7 列：图库（主图 4:5，缩略图竖排 4 个，点击切换，支持放大）。
- 右 5 列：信息区，sticky 距顶 120。
- 下方通栏：故事、材质、护理、配送、相关。

**右栏顺序**

1. Breadcrumb：`Kolleksjon / Agder / Armbånd`
2. 系列标签：`AGDER-KOLLEKSJONEN`
3. H1：`Agder Armband — Typleband`
4. 价格：`kr 399,–` + `Inkl. 25 % mva. Frakt beregnes i kassen.`
5. 颜色：`Natur` / `Rød`（圆点 + 名称）
6. 尺寸：`S/M 16–18 cm` / `M/L 18–20 cm` + `Størrelsesguide`
7. 数量 + `Legg i handlekurv`
8. 服务：`Levering 2–5 virkedager`、`14 dagers angrerett`、`Gratis retur`（若属实）
9. 手风琴：
   - `Materialer & mål`：`100 % bomull (renning), 100 % ull (innslag). Bredde 9 mm. Justerbar lengde 16–20 cm.`（示例，按实际填）
   - `Pleie`：`Håndvask 30 °C, lufttørk. Unngå å vri.`
   - `Frakt & retur`
   - `Historien bak mønsteret`：2–3 句 + `Les hele historien →`
10. 透明生产行：`Designet i Norge · Vevd i [Norge / Portugal / …]` —— **必填字段，不可含糊**。

**故事区（通栏）**

- H2 `Mønsteret`，纹样大图 + 3 段：出处（地区 / 年代 / 用途）、结构（经纬 / 几何）、我们的改动（尺寸 / 配色 / 用途）。
- 侧栏「文化档案」卡：`Opprinnelse`、`Teknikk`、`Materialer`、`Kilde`、`Håndverker`。
- 引用：工艺人一句 + 署名。

**相关**：`Flere fra Agder` 3 件。

**移动端**：图库横滑 + 圆点；加购吸底（价格 + 按钮），上滑隐藏。

**SEO**

- Title：`{Produktnavn} — håndvevd armbånd | ARVVEV`
- Description：`{Produktnavn} i {materiale}, vevd i Agder-tradisjon. Justerbar, 9 mm. Fra kr 399.`

### 5.4 Heritage / 文化基础

**目标**：建立「我们真的做了功课」的信任；为产品页提供可链接的出处；不假装学术。

| # | 模块 | 高度 | 内容 |
|---|---|---|---|
| 1 | Hero | 640 | H1 `Båndveving` + 副标 `En norsk tradisjon i hendene` + 织机大图 |
| 2 | 导语 | 360 | 三句话讲清 Båndveving 是什么 |
| 3 | 技术词典 | 720 | 4 张卡：Båndveving / Grindvev / Plukkbånd / Typleband |
| 4 | 地图与时间线 | 640 | Agder 高亮、Setesdal 标注；3–5 个节点 |
| 5 | 纹样档案 | 800 | 3 个纹样卡：名称、地区、用途、结构、授权状态 |
| 6 | 我们如何用 | 360 | 3 条原则：不改结构 / 不改文化含义 / 改动要说明 |
| 7 | 来源 | 240 | 编号列表 + 外链 + `Sist oppdatert` |
| 8 | CTA | 240 | `Se kolleksjonen` |

**文案注意**

- `dokumentert`（有文献记录的）只在真有来源时使用。
- 不写 `viking`。
- 每个纹样卡必须有 `Kilde` 字段，没有来源就不上线。

**SEO**：`Båndveving — norsk vevtradisjon fra Agder | ARVVEV`

### 5.5 Craft & Responsibility

**目标**：把生产地、合作方式、材料讲清楚；让批发与寄售伙伴放心。

| # | 模块 | 高度 | 内容 |
|---|---|---|---|
| 1 | Hero | 520 | H1 `Håndverk & ansvar` |
| 2 | 生产矩阵 | 560 | `Design / Vev / Montering / Materiale` × 每个 SKU，明确国家 |
| 3 | 合作原则 | 640 | 付费打样、署名、授权、报酬 四条 |
| 4 | 材料 | 480 | 棉 / 羊毛 / 亚麻 / 金属，来源与认证（若有） |
| 5 | 护理与耐用 | 360 | 延长使用寿命 |
| 6 | 包装与剩余 | 360 | 可回收纸材、无塑料 |
| 7 | FAQ + Contact | 240 | 链接 |

**关键 UI**：矩阵表在移动端转成卡片，每张卡显示 `Produkt → Designet i / Vevd i`。

**文案示例**：`Vi skiller mellom norsk design, norsk kulturinspirasjon, norsk produksjon og produksjon i utlandet. Hvor det er relevant, står det eksplisitt på produktsiden.`

### 5.6 About

| 模块 | 内容 |
|---|---|
| Hero | H1 `Arv. Vev. ARVVEV.` |
| 创始人信 | 占位，300 字以内，第一人称 |
| 字源 | `Arv er det vi har fått. Vev er det vi gjør med det. Navnet binder dem sammen.` |
| 价值观 | 5 条（文化尊重 / 当代传承 / 设计与品质 / 跨文化连接 / 透明与责任） |
| 时间线 | 2026 构想 → 2027 Agder → 2028 挪威其他地区 → 2029+ 国际联名（示例） |
| 团队与伙伴 | 创始人、工艺人、摄影师（待补） |
| 媒体 | 可下载 Logo、品牌简介、图片包（Press kit） |
| CTA | `Se kolleksjonen` / `Kontakt oss` |

价值观文案用英文原文的五条，不逐字直译成口号：

> Cultural Respect · Living Heritage · Design & Quality · Cultural Connection · Transparency & Responsibility

每条配 1 句具体行为，例如「文化尊重」→ `Vi navngir kilden, ikke bare mønsteret.`

---

### 5.7 Journal

**Index**：Hero 360 + 分类 chips（`Mønster` / `Håndverk` / `Mennesker` / `Reiser`）+ 6 篇卡片（图 3:2）+ 订阅。

**Article**：最大宽 720，18px / 1.8；图注 13px stone；文末作者卡 + 相关 2 篇 + 分享。

**文章模板**：标题 → 导语 → 3–5 段正文 → 1 张过程图 → 1 段引用 → 来源。每篇 600–900 字，不做长文。

**选题池（首发 6 篇）**

1. Hva er båndveving?
2. Typleband fra Setesdal — et mønster med adresse
3. Slik velger vi ull
4. Møt [vever] i Agder
5. Hvorfor vi ikke kaller det «viking»
6. Slik tar du vare på et vevd armbånd

### 5.8 Gift Guide

- H1：`Gaver med en historie` / `Gifts with a story`
- 三档：`Under kr 400` / `400–600` / `600+`，每档 2–3 件。
- 加：`Gavekort`（若做）、`Gaveinnpakning` 说明、节日配送截止日（季节性）。
- 移动端：档位做成 tabs。

### 5.9 购物车与结账

**Cart drawer**

- 右侧滑入，宽 420；商品行：图 80×100、名称、颜色 / 尺寸、数量、价格、移除。
- 底部：小计、`Mva. er inkludert`、`Frakt beregnes i kassen`、`Til kassen`、`Fortsett å handle`。
- 空状态：`Kurven er tom.` + 推荐 2 件。
- 若有免运费阈值，显示进度条（`kr 750` 为示例，待定）。

**Checkout**

- 平台限制：Shopify 标准版 checkout 仅支持有限的品牌化（logo / 颜色 / 字体），不能完全自定义布局 → 设计稿必须标注「仅品牌化」。
- 必须可见：Vipps、Klarna、Visa / Mastercard、`Trygg betaling`、退换链接、隐私链接。
- 字段：epost、navn、adresse、postnr、by、telefon；`Samme som leveringsadresse`。
- 错误态：行内红字 + 顶部汇总；不在结账页放营销弹窗。

### 5.10 Contact & FAQ

**表单字段**：navn、epost、emne（Ordre / Produkt / Presse / Grossist / Annet）、melding、GDPR 勾选。

**侧栏**：`post@arvvev.no`（占位）、`Svar innen 1–2 virkedager`、Instagram、退货地址。

**FAQ 八条**

1. Hvor lang er leveringstiden?
2. Kan jeg returnere varen?
3. Hvor kommer mønstrene fra?
4. Hvordan pleier jeg armbåndet?
5. Sender dere utenfor Norge?
6. Selger dere til butikker?（跳转 Wholesale 说明）
7. Er produktene håndlaget?
8. Hvordan finner jeg riktig størrelse?

### 5.11 法务 / 配送 / 退换

| 页面 | 内容 |
|---|---|
| Personvern | 数据用途、Cookie、邮件、分析、保留期、用户权利 |
| Vilkår | 公司信息、价格、订单、支付、交付、风险转移、退换、责任 |
| Frakt & levering | 承运商、时效、运费、追踪、跨境关税 |
| Angrerett | 14 天、例外、退货地址、退款时限 |

版式：最大宽 720；H2 锚点导航（左栏 sticky）；页脚显示「Sist oppdatert」。

### 5.12 404 / Password

- **404**：`Denne siden fant ikke veien hjem.` + `Til forsiden` + 搜索 + 3 个推荐产品。
- **Password**：品牌图 + `Kommer snart` + 邮箱收集，不做倒计时。

---

## 6. 双语与文案

### 6.1 语言策略

- 挪威语是「真话」，英语是「翻译」，不是两种语气。
- 用 bokmål，不用 nynorsk；避免丹麦语拼写。
- 数字格式：`kr 399,–`（逗号小数）；日期 `24.11.2026`。
- 尺寸用 cm，重量用 g。
- 英语保留挪威专有词并解释：`båndveving`、`grindvev`、`plukkbånd`、`typleband`。

### 6.2 全局 UI 文案

| Key | Norsk | English | 中文 |
|---|---|---|---|
| nav.shop | Handle | Shop | 商店 |
| nav.story | Historien | Our story | 品牌故事 |
| nav.gifts | Gaver | Gifts | 礼品 |
| nav.journal | Journal | Journal | 日志 |
| nav.search | Søk | Search | 搜索 |
| nav.account | Konto | Account | 账户 |
| nav.cart | Kurv | Cart | 购物车 |
| cta.add | Legg i handlekurv | Add to cart | 加入购物车 |
| cta.buy | Kjøp nå | Buy now | 立即购买 |
| cta.explore | Utforsk kolleksjonen | Explore the collection | 探索系列 |
| cta.read | Les mer | Read more | 了解更多 |
| cta.back | Tilbake | Back | 返回 |
| cart.empty | Kurven er tom | Your cart is empty | 购物车为空 |
| cart.subtotal | Delsum | Subtotal | 小计 |
| cart.vat | Inkl. 25 % mva. | VAT included | 含增值税 |
| cart.checkout | Til kassen | Checkout | 去结账 |
| pdp.incl | Inkl. mva. Frakt beregnes i kassen. | VAT included. Shipping calculated at checkout. | 含税，运费结算时计算 |
| pdp.soldout | Utsolgt | Sold out | 售罄 |
| pdp.notify | Varsle meg | Notify me | 到货通知 |
| pdp.size | Størrelse | Size | 尺寸 |
| pdp.colour | Farge | Colour | 颜色 |
| pdp.qty | Antall | Quantity | 数量 |
| pdp.materials | Materialer & mål | Materials & dimensions | 材质与尺寸 |
| pdp.care | Pleie | Care | 护理 |
| pdp.shipping | Frakt & retur | Shipping & returns | 配送与退换 |
| pdp.story | Historien bak mønsteret | The story behind the pattern | 纹样故事 |
| form.email | E-post | Email | 邮箱 |
| form.name | Navn | Name | 姓名 |
| form.message | Melding | Message | 留言 |
| form.send | Send | Send | 发送 |
| form.required | Påkrevd | Required | 必填 |
| form.thanks | Takk! Vi svarer innen 1–2 virkedager. | Thank you. We reply within 1–2 business days. | 谢谢，我们会在 1–2 个工作日内回复 |
| newsletter.title | Historier fra vevstolen | Stories from the loom | 来自织机的声音 |
| newsletter.cta | Meld meg på | Subscribe | 订阅 |
| footer.rights | Alle rettigheter reservert | All rights reserved | 版权所有 |

### 6.3 产品命名规则

`{Series} {Type} — {Pattern}`

- `Agder Armband — Typleband`
- `Agder Bagasjetag — Kross`
- `Agder Klokkeremme — Bølge`

规则：纹样名必须来自可核实的地区或档案命名，不自创「维京」「符文」类名字。

### 6.4 文化叙事模板（每款 120–180 字）

1. **出处**：`Mønsteret er dokumentert i {地区}，brukt til {用途}.`
2. **结构**：`Det er vevd med {经线} som renning og {纬线} som innslag, i {宽度}.`
3. **改动**：`Vi har beholdt {结构 / 比例}，men endret {尺寸 / 配色 / 用途}.`
4. **署名**：`Vevd av {工艺人 / 工坊} i {地点}.`
5. **来源**：`Kilde: {文献 / 机构}.`

### 6.5 禁用词

`viking`、`rune`、`mystisk`、`autentisk`（无证据时）、`ekte norsk`（无证据时）、`håndlaget i Norge`（未确认时）、`100 % bærekraftig`、`unikt`（滥用）。

---

## 7. 电商与技术

### 7.1 平台建议

| 方案 | 优点 | 缺点 | 适合 |
|---|---|---|---|
| **Shopify**（推荐） | 双语、支付、寄售 / 批发、稳定 | 月费 + 交易费；checkout 定制有限 | 首发 |
| Webflow + Shopify Buy Button | 视觉自由 | 结账割裂、库存弱 | 内容为主 |
| WooCommerce | 可控、便宜 | 维护、安全、插件成本 | 有技术团队 |

### 7.2 功能清单（P0）

- 双语切换、货币 NOK。
- 产品变体（颜色 / 尺寸）、库存、售罄通知。
- 购物车抽屉、免运费进度、折扣码。
- 支付：Vipps、Klarna、Visa / Mastercard（以挪威实际可用性为准）。
- 运费规则：挪威 69 NOK 起 / 满 750 免（示例，待定）；欧洲与全球分区。
- 税费：含 25% MVA 显示；跨境按目的地规则。
- 订单邮件：确认、发货、退款。
- 邮件营销：Klaviyo 或 Mailchimp（欢迎流、弃购流）。
- 分析：GA4 + Consent Mode，或 Plausible。
- 评论：Judge.me（可选，首发可无）。
- Instagram feed：轻量嵌入，不拖慢 LCP。

### 7.3 支付、物流、税费

- Vipps 挪威首选；Klarna 分期；卡支付兜底。
- 物流：Posten / Bring；小件包裹，2–5 工作日。
- 退货：14 天 angrerett；退货运费由谁承担必须在页面写清。
- 关税：挪威非欧盟，寄欧洲需 IOSS 或收件人付税，页面必须说明。

### 7.4 合规

- GDPR：隐私政策、Cookie 分类同意、处理者清单、邮件双重确认。
- 消费者法：价格含税、14 天撤销权、清晰的公司信息与联系方式。
- 商标：ARVVEV 使用前做商标与域名检索（原文已提示）。
- 无障碍：WCAG 2.2 AA。

### 7.5 性能与埋点

- LCP < 2.5s（4G），CLS < 0.1，INP < 200ms。
- 图片 AVIF / WebP + 响应式 `srcset`；首屏只预加载 1 张。
- 字体子集化（latin + latin-ext），`font-display: swap`。
- 事件：`view_item`、`add_to_cart`、`begin_checkout`、`purchase`、`newsletter_signup`、`wholesale_form_submit`、`pattern_story_open`。

### 7.6 集成

Instagram、Pinterest（视觉品类有效）、Google Merchant Center、Trustpilot（后期）、ERP / 库存（后期）。

---

## 8. SEO

### 8.1 关键词地图

| 页面 | 主词 | 辅词 |
|---|---|---|
| Home | norsk håndverk | vevde armbånd, norsk design |
| Shop | vevde armbånd | båndveving, armbånd ull |
| PDP | {produktnavn} | håndvevd armbånd, gave |
| Heritage | båndveving | grindvev, plukkbånd, typleband |
| Gift | norske gaver | håndverksgaver, gave under 500 |
| About | ARVVEV | norsk designmerke |

### 8.2 Metadata

| 页面 | Title（≤60） | Description（≤155） |
|---|---|---|
| Home | ARVVEV — Tradisjon, vevd inn i hverdagen | Vevde armbånd og tilbehør inspirert av norsk båndveving. Designet i Norge, laget for hverdagen. |
| Shop | Agder-kolleksjonen — vevde armbånd · ARVVEV | Seks håndvevde produkter i bomull og ull. To farger, tre mønstre. Fra kr 299. |
| PDP | Agder Armband — Typleband · ARVVEV | Håndvevd armbånd i bomull og ull, 9 mm. Justerbar. Fra kr 399. |
| Heritage | Båndveving — norsk vevtradisjon · ARVVEV | Hva er båndveving, grindvev og plukkbånd? Les om tradisjonen vi bygger på. |
| Craft | Håndverk & ansvar · ARVVEV | Hvor og hvordan produktene lages. Åpenhet om materialer, produksjon og samarbeid. |
| Gift | Gaver med en historie · ARVVEV | Håndvevde gaver fra kr 299. Pakket i naturpapir, med kulturhistorisk kort. |

### 8.3 结构化数据

- `Organization`：logo、sameAs、contactPoint。
- `Product`：name、image、description、sku、brand、offers（priceCurrency NOK、availability）。
- `BreadcrumbList`。
- `Article`（Journal）。
- `FAQPage`（FAQ）。

### 8.4 hreflang

```html
<link rel="alternate" hreflang="nb-NO" href="https://arvvev.com/" />
<link rel="alternate" hreflang="en" href="https://arvvev.com/en/" />
<link rel="alternate" hreflang="x-default" href="https://arvvev.com/" />
```

---

## 9. 内容生产清单

| # | 内容 | 规格 | 数量 | 负责人 | 截止 |
|---|---|---|---|---|---|
| 1 | Hero 工艺图 | 3:2 / 16:9，≥3000px | 3 选 1 | 摄影 | D21 |
| 2 | 产品图（6 SKU） | 4:5，白底 + 场景 | 6×6 | 摄影 | D35 |
| 3 | 纹样特写 | 1:1，微距 | 3 | 摄影 | D35 |
| 4 | 工艺人肖像 | 4:5，自然光 | 1–2 | 摄影 | D42 |
| 5 | 纹样档案 | 每款 150 字 + 来源 | 3 | 品牌 | D28 |
| 6 | 产品文案 | 每款 120–180 字 | 6 | 品牌 | D35 |
| 7 | 挪 / 英翻译 | 母语审校 | 全站 | 译者 | D45 |
| 8 | 包装与卡片 | 印刷文件 | 2 | 设计 | D42 |
| 9 | 法务文本 | 隐私 / 条款 / 退换 / 配送 | 4 | 法务 | D45 |
| 10 | 邮件流 | 欢迎 3 封 + 弃购 2 封 | 5 | 品牌 | D55 |

---

## 10. 排期（对齐 90 天）

| 周 | 设计 | 内容 | 开发 |
|---|---|---|---|
| W1–2 | 竞品与情绪板、IA 确认 | 纹样资料、命名核查 | 平台开户、域名 |
| W3–4 | 线框（Home / Shop / PDP） | 产品拍摄脚本 | 主题选型、数据模型 |
| W5–6 | 视觉稿 A01–A08 | 首批拍摄 | 首页 / 列表 / 详情搭建 |
| W7 | 组件库 C01 / C02 | 文案初稿 | 组件开发 |
| W8 | 移动与平板适配 | 翻译 | 购物车 / 结账 |
| W9 | 内容页 A09–A14 | 纹样档案 | 内容页、SEO |
| W10 | 法务 / FAQ / 404 | 法务审校 | 合规、邮件、分析 |
| W11 | 设计验收 | 全站校对 | QA、性能、无障碍 |
| W12 | 上线素材 | 上线公告 | 发布、监控 |

**关键依赖**：产品摄影完成 → 视觉定稿；纹样授权完成 → 文化页与 PDP 故事区；支付账户开通 → 结账测试。

---

## 11. 验收清单

**设计**

- [ ] 所有 P0 页面有桌面 + 移动稿
- [ ] 组件状态齐全（hover / focus / disabled / error / empty / loading）
- [ ] 文案与第 6 章一致，无 lorem ipsum
- [ ] 图片比例、裁切、安全区正确
- [ ] 颜色对比达标

**开发**

- [ ] 1440 / 1280 / 768 / 390 四档无横向滚动
- [ ] 双语切换保留当前页面
- [ ] 加购、库存、售罄、折扣码正确
- [ ] Vipps / Klarna / 卡支付沙盒通过
- [ ] 运费、税费、退货规则与页面一致
- [ ] 404、搜索无结果、表单错误态正常
- [ ] Lighthouse：Performance ≥ 85（移动），Accessibility ≥ 95，SEO ≥ 95
- [ ] sitemap.xml、robots.txt、hreflang、结构化数据通过校验
- [ ] Cookie 同意前不加载分析脚本
- [ ] 订单邮件、弃购邮件触发正确

---

## 12. 风险与开放问题

| # | 问题 | 影响 | 处理 |
|---|---|---|---|
| 1 | ARVVEV 商标 / 域名可用性未查 | 可能改名，全站返工 | W1 完成检索，冻结前不做视觉定稿 |
| 2 | 纹样授权与出处未核实 | 文化页、产品页无法上线 | 每个纹样建档，无来源不上架 |
| 3 | 「挪威制造」表述 | 合规与信任风险 | 每 SKU 独立字段，法务审 |
| 4 | 价格未核算 | 上线后亏损 | 打样报价后重算单位经济 |
| 5 | 摄影预算 | 视觉上限 | 先拍 3 款，复用素材 |
| 6 | 挪威语翻译质量 | 本地信任 | 母语审校，不用机翻直出 |
| 7 | .no 域名门槛 | 品牌本地化 | 先 .com |
| 8 | Shopify checkout 限制 | 结账体验 | 设计只做品牌化，不承诺深度定制 |
| 9 | 寄售库存与结算 | 现金流 | 小批量、约定退回 |
| 10 | 首发 SKU 太少 | 页面显空 | 用故事与工艺内容补足，不凑 SKU |

---

## 附录 A：设计 Tokens（CSS）

```css
:root {
  --ivory: #F6F1E7;
  --paper: #FBF8F1;
  --linen: #E4D9C6;
  --charcoal: #2A2925;
  --stone: #8A8377;
  --forest: #33473A;
  --brick: #8C3B2E;
  --wool: #C9B49A;

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Inter", system-ui, sans-serif;

  --step--1: 0.8125rem;
  --step-0: 1rem;
  --step-1: 1.125rem;
  --step-2: 1.375rem;
  --step-3: 1.75rem;
  --step-4: 2.75rem;
  --step-5: 4rem;
  --step-6: 5.5rem;

  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;
  --space-4: 16px;  --space-5: 24px;  --space-6: 32px;
  --space-7: 48px;  --space-8: 64px;  --space-9: 96px;
  --space-10: 128px;

  --container: 1280px;
  --gutter: 24px;
  --radius: 2px;
  --border: 1px solid rgba(42, 41, 37, .14);
  --shadow: 0 12px 40px rgba(42, 41, 37, .10);
  --ease: cubic-bezier(.2, .6, .2, 1);
}
```

## 附录 B：线框

**首页**

```text
┌──────────────────────────────────────────────┐
│ announcement                                 │
├──────────────────────────────────────────────┤
│ ARVVEV      Shop  Historien  Gaver     ⌕ ◎ ⊙│
├──────────────────────────────────────────────┤
│                                              │
│   AGDER-KOLLEKSJONEN · 2027                  │
│   Tradisjon, vevd inn                        │
│   i hverdagen.                               │
│   [Utforsk]  [Les historien]                 │
│                              (hero image)    │
├──────────────────────────────────────────────┤
│        "Vi tror at tradisjon ikke bare ..."  │
├──────────────────────────────────────────────┤
│  Agder-kolleksjonen                          │
│  ┌────────┐  ┌────────┐  ┌────────┐          │
│  │ 4:5    │  │ 4:5    │  │ 4:5    │          │
│  └────────┘  └────────┘  └────────┘          │
├──────────────────────────────────────────────┤
│  ┌───────────────┐   Mønstre med en adresse  │
│  │   heritage    │   ...                      │
│  └───────────────┘                            │
├──────────────────────────────────────────────┤
│  01 Undersøk  02 Vev  03 Fullfør  04 Bær     │
├──────────────────────────────────────────────┤
│  [ pattern macro image + annotations ]       │
├──────────────────────────────────────────────┤
│  portrait   "Vi arver ikke bare et mønster." │
├──────────────────────────────────────────────┤
│  Journal teaser ×2                           │
├──────────────────────────────────────────────┤
│  Historier fra vevstolen   [email] [Meld]    │
├──────────────────────────────────────────────┤
│  footer 4 cols                               │
└──────────────────────────────────────────────┘
```

**产品页**

```text
┌──────────────────────────────────────────────┐
│ header                                       │
├───────────────────────┬──────────────────────┤
│ ┌───────────────────┐ │ AGDER-KOLLEKSJONEN    │
│ │                   │ │ Agder Armband        │
│ │   main 4:5        │ │ — Typleband          │
│ │                   │ │ kr 399,–             │
│ └───────────────────┘ │ Inkl. mva.           │
│ [t1][t2][t3][t4]      │ Farge  ● ○           │
│                       │ Størrelse [S/M][M/L] │
│                       │ [− 1 +] [Legg i kurv]│
│                       │ ✓ Levering 2–5 dager │
│                       │ ▸ Materialer & mål    │
│                       │ ▸ Pleie               │
│                       │ ▸ Frakt & retur       │
│                       │ ▸ Historien           │
├───────────────────────┴──────────────────────┤
│  Mønsteret                                   │
│  [pattern]  Hvor det kommer fra / Hvordan …  │
│  ┌ Kulturarkiv ────────────────────────────┐ │
│  │ Opprinnelse · Teknikk · Materialer ·   │ │
│  │ Kilde · Håndverker                     │ │
│  └────────────────────────────────────────┘ │
├──────────────────────────────────────────────┤
│  Flere fra Agder  ×3                         │
└──────────────────────────────────────────────┘
```

**移动端关键规则**

- display-xl 52 / 0.98；Hero 图 4:5；CTA 通栏高 52。
- PDP 加购吸底：价格 + `Legg i kurv`，上滑隐藏。
- 导航抽屉全屏，分类 28px，底部语言与社交。

## 附录 C：来源

1. ARVVEV Bilingual Brand Strategy，Concept V1.0，November 2026（本项目源文件）。
2. Norges Husflidslag — Plukkbånd på grindvev：https://husflid.no/plukkband-pa-grindvev/
3. Store norske leksikon — Typleband：https://snl.no/typleband
4. Norges Husflidslag — Håndverksbiennalen 2026：https://husflid.no/handverksbiennalen-2026/
5. Patentstyret — Who owns the patterns for national costumes：https://www.patentstyret.no/en/articles/who-owns-the-patterns-for-national-costumes-bunad-and-festive-costumes
6. Patentstyret — Trademark information：https://www.patentstyret.no/en/trademark
7. Altinn — Value-added tax：https://info.altinn.no/en/start-and-run-business/direct-and-indirect-taxes/indirect-taxes/value-added-tax/
8. Forbrukerrådet — Right to cancel：https://www.forbrukerradet.no/regret-a-purchase/

> 本文档为执行草案，不构成法律、税务或商业可行性意见。ARVVEV 为工作名称，价格、预算、纹样出处与合规要求均为待验证假设。
