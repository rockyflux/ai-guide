# Coding Plan 与渠道

> [!IMPORTANT]
> 按《[生成式人工智能服务管理暂行办法](https://www.gov.cn/zhengce/zhengceku/202307/content_6891752.htm)》，境外生成式 AI 未合规向境内提供服务的，可被技术措施处置（常见表现是无法直接访问）。本页下方多数产品链接若打不开或不能用，请使用网络代理工具；代理使用请自行确认合规。

## AI 编程套餐与模型渠道

## 购买前的计费与选型要点

比价前先记住三点：

1. **按量计费通常看三项**：输入、输出和缓存。只报输入价、不说明输出价和缓存规则，不能直接比较。中转站还可能在官方价格上加倍率，见[API 中转站](/programming/api-relay-station.html)。
2. **能力、价格、速度通常不能同时拉满**。包月套餐看似便宜，实际还要看日额度、可用模型和高峰限速。先确定自己最看重能力、成本还是速度。
3. **Agent 不要只看单价**。多轮工具调用更依赖首字速度，长会话则受缓存命中率影响。对比中转时，还要确认写缓存是否收费、能否跨会话命中，并参考文末 [Kan LLM](#中转检测与选型工具) 的延迟数据。

![购买前比价三点清单](../assets/images/coding-plan/01-infographic-pricing-checklist.png)

## 不知道怎么选时

选择困难时，可以先按下面三条走，不必一开始就啃完整比价表：

1. **优先 Cursor Auto**：不限 Token，月预算约 ¥30，适合先把日常编码跑起来。
2. **入门套餐首选 Command Code**：低门槛试用开源 Coding 模型与额度，见下文 [开源模型向 Coding 订阅](#开源模型向-coding-订阅)。
3. **要更全面的订阅与比价**：先看下文 [AI 会员订阅比价，全网最低价](#_1-ai-会员订阅比价-全网最低价)，再按需进入中转或电商渠道。

## 第三方中转与接入渠道

主要风险：

- 稳定性、额度和风控由第三方决定。
- 上游来源可能不透明，套餐规则也可能频繁调整。
- 私有渠道可能违反平台服务条款，存在封号、额度缩水和跑路风险。
- 电商渠道要重点核实售后、退款、封号和更换策略。

### 中转服务分类

先按**用途**分类，再比较价格。会员订阅比价站只聚合公开标价与库存；按量网关和电商代充的计费方式与风险不同。倍率和平台币换算见[API 中转站](/programming/api-relay-station.html)，检测工具见文末[检测工具与补充资源](#检测工具与补充资源)。

![中转渠道三类与风险](../assets/images/coding-plan/02-comparison-relay-channels.png)

> [!NOTE]
> 下表为约 2026-09 公开页可见标价，中转站调价较快。「登录后见价」表示首页没有稳定公开套餐。重点核对：**人民币实付**、**额度口径**（美元额度、积分或日重置）、**倍率和缓存规则**。

#### 1. AI 会员订阅比价，全网最低价

适合买 ChatGPT、Claude、Gemini、Grok、Cursor 等会员前，先横向看各家卡网公开价、库存和更新时间。比价站不卖货、不参与交易；付款与售后以原店铺页面为准。

| 服务 | 价格口径 | 简述 | 链接 |
|---|---|---|---|
| **AI价网** | 免费比价 | 卡网 AI 会员订阅比价：按标准商品聚合有货最低价、库存与店铺 | https://aiprice.club/ |
| **货名单** | 免费比价 | 卡网比价，并可查黑名单与卡网溯源；非营利，不卖货 | https://hmd.ngo/ |
| **PriceAI** | 免费比价 | 官方订阅、卡网、官方 API 与中转 API 同一入口比较 | https://priceai.cc/ |

#### 2. 聚合 API / 按量网关（New API 类）

适合已有工具链、接受按 token 或倍率计费，并需要统一接入 GPT、Claude、Gemini 和国产模型的用户。具体价格通常要登录控制台查看。

| 服务 | 公开价格参考 | 简述 | 链接 |
|---|---|---|---|
| **B.AI** | 充值 / Credits，具体档位以控制台为准 | 多模型接入和 Agent 基础设施，偏高频及加密支付场景 | https://b.ai/ |
| **快跑API** | 登录后见价，按量 | 多模型聚合，OpenAI 兼容，500+ 模型 | https://kuaipao.ai/ |
| **AtlasAPI** | 登录后见价，按量 | 多供应商路由和故障切换 | https://aixoras.com/ |
| **ToAPIs** | 登录后见价，按量 | 文本、图像、视频多模型接入 | https://toapis.com/ |
| **APIKEY.FUN** | 登录后见价，按量 | 适配 Claude Code、Codex 的多模型网关 | https://apikey.fun/ |
| **CodexAPIs** | 登录后见价，CDK 充值兑换 | 可查模型价格，偏 Codex 和 Coding | https://codexapis.com/ |
| **NewCodex** | 按量，宣称约 1 元换 1 美元额度；Codex 可低至约 0.06 倍率 | New API 架构，偏 Codex / Claude Coding 按量中转 | https://newcodex.cn/ |
| **合租巴士** | 登录后见价，宣传低倍率，可开票 | 偏 Claude Code、Codex 的按量中转 | https://hezubus.cc/ |
| **ooioo** | 登录后见价 | Coding Agent 接入，兼容 OpenAI、Anthropic | https://ooioo.work/ |
| **嘀嘀嘀 AI** | 登录后见价 | New API 架构多模型网关 | https://dddai.dev/ |
| **SHUAI API** | 登录后见价 | 统一网关和管理面板 | https://api.shuaiapi.com/ |
| **CodeRelay** | 登录后见价 | New API 架构统一网关 | https://cdn.coderelay.cn/ |
| **GateAI** | 登录后见价 | 单 Key 多模型，支持智能路由 | https://gateai.cc/ |
| **FastAIToken** | 登录后见价 | OpenAI 兼容中转，提供统一鉴权和路由 | https://www.fastaitoken.com/ |
| **Wokey** | 按量，宣称相对官价约 1/10；USDT 充值 | OpenRouter 类聚合，兼容 OpenAI / Anthropic；每条响应带 TEE 证明，可离线核官方上游 | https://wokey.ai/ |

#### 3. 电商与非官方店铺（代充、拼车、账号）

风险最高，售后、封号、额度缩水和跑路更常见。只适合临时试用，购买前务必确认退款和换号策略。

| 渠道 | 价格口径 | 简述 | 链接 |
|---|---|---|---|
| **淘宝** **闲鱼** | 卖家自标 | 搜索不同卖家套餐 | [淘宝搜索](https://s.taobao.com/search?q=claude+code) / [Claude code](https://www.goofish.com/search?q=claude+code) |
| **ldxp 小店（Cursor）** | 店铺标价 | Cursor Auto月卡 | https://pay.ldxp.cn/shop/xxdlzs |
| **ldxp 小店（ai教父）** | 店铺标价 | 官方直冲plus，pro5x ，pro20x，Max20x | https://pay.ldxp.cn/shop/AEUQ8PP3 |
| **wzyp 小店（源头AI）** | 店铺标价 | 非官方店铺 | https://wzyp.cn/shop/A8KYS0FY |
| **wzyp 小店（陆柒科技）** | 店铺标价 | 非官方店铺 | https://wzyp.cn/shop/M18V0XVF |
| **wzyp 小店（aimfshop）** | 店铺标价 | 非官方店铺 | https://wzyp.cn/shop/aimfshop |
| **wafase** | 店铺标价 | 老牌店，ChatGPT，Cursor充值 | https://wafase.com/ |
| **Acc-OTAOR** | 店铺标价 | Google、ChatGPT 等账号采购 | https://shop.qaoqo.com/products/ |
| **catfk（agiclaude）** | 店铺标价 | 偏 Claude，非官方店铺 | https://catfk.com/shop/asi |
| **catfk（agi）** | 店铺标价 | 非官方店铺 | https://catfk.com/shop/agi |
| **红鱼小店** | 店铺标价 | AI 会员与订阅类代充、成品号 | https://hongyu888.vip/ |
| **宫园熏的订阅铺** | 店铺标价 | AI 会员与订阅类代充 | https://ai-melody.store/ |
| **出海酷** | 店铺标价 | AI 会员、成品号及接码等数字商品 | https://q.chuhai.cool/ |
| **ZyNexus** | 店铺标价 | ChatGPT 会员 CDK 代充 | https://shop.zynexus.top/products |
| **CallAI 小铺** | 店铺标价 | ChatGPT Plus / Pro 正价代充（本人账号），Codex 可用；亦有 Gemini | https://shop.callai.one/ |
| **暗语 Anyu Hub** | 免费查阅 | 闲鱼、转转、小红书上的 AI 订阅与二手暗语对照，用来辨认拼车、代充话术 | https://anyu.luckhub.cc/ |

> [!WARNING]
> 上表服务适合补接入能力或短期试用，不适合高敏感、强稳定性或长期不可中断的生产流程。部分私有渠道可能违反平台服务条款，链接仅供参考，不构成推荐或担保。重要项目优先选择官方订阅或企业采购。

## 海外官方 Coding Plan

支付、网络和账号环境稳定时，海外原厂订阅通常接入更直接，产品更新也更快。

### 开源模型向 Coding 订阅

偏开源权重模型、低价入门或本地 + 云额度组合；与 Cursor / Claude 等闭源原厂订阅互补。

| 产品 | 套餐 | 价格 | 特点 | 官方链接 |
|---|---|---|---|---|
| **ClinePass** | Pass | 约 $9.99/月（首月常见更低） | Cline 内置开源权重模型订阅，无需自备 Key | https://cline.bot/cline-pass |
| **Ollama** | Free | $0 | 本地无限跑模型；云端含起步额度，可按量加购 | https://ollama.com/pricing |
|  | Pro | $20/月（年付约 $16.67） | 每月约 $60 云额度；更大模型与多模型并发 | 同上 |
|  | Max | $100/月 | 每月约 $300 云额度；约 10 并发；优先新模型 | 同上 |
| **OpenCode Go** | Go | $10/月，可按需充值 | 官方订阅，覆盖主流开源 Coding 模型 | https://opencode.ai/zh/go |
| **OpenKodo** | Lite | $4.99/月 | 约 $60 额度；DeepSeek / GLM / Hunyuan；官价按量，兼容 OpenAI / Anthropic | https://openkodo.ai/ |
|  | Go | $9.9/月 | 约 $120 额度；开源模型 + MiniMax M4 / Claude Haiku 5.5；可接 Codex / Claude Code / Cursor | 同上 |
|  | Pro | $19.9/月 | 约 $250 额度；解锁 GPT / Claude 旗舰；更高并发与优先路由 | 同上 |
| **Command Code** | Go | $1/月 | 约 $10 额度；偏开源模型入门 | https://commandcode.ai/zh/pricing |
|  | GOAT | $10/月 | 约 $70–80 额度；开源模型重度用量 | 同上 |
|  | Pro | $20/月 | 约 $80 额度；共享池含高级模型 | 同上 |
|  | Max 10× / 20× | $100 / $200/月 | 约 $150 / $300 额度；高频 Agent | 同上 |

## 选购建议

按这个顺序判断：

1. 确定购买的是`工具订阅`、`原厂订阅`还是`聚合型 Coding Plan`。
2. 确定主要工作位置：IDE、CLI、网页控制台还是 API。
3. 对齐输入、输出、缓存价格，并确认额度、模型名单和上下文长度。
4. 重度使用 Agent 时，额外比较首字速度和缓存命中率。

简单经验：

- 不想折腾接入，选工具订阅。
- 想要原厂体验，选原厂计划。
- 想兼顾成本、模型切换和多工具复用，选聚合型计划。
- 能力、价格、速度很难同时拉满，先确定最看重的 1 至 2 项。

![选购判断顺序](../assets/images/coding-plan/04-flowchart-purchase-path.png)

## 检测工具与补充资源

### 中转检测与选型工具

中转接入前，可以按“延迟与可用率 → 可信度排行 → 模型指纹检测”的顺序检查。若渠道宣称走官方上游，还可对照 TEE 远程证明（见下表 Proof of Observation），不必只信运营方口头保证。

| 服务                       | 价格口径       | 简述                                                        | 链接                                                                                                     |
| ------------------------ | ---------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Kan LLM**              | 免费监测       | 首 Token 延迟、TPS、可用率与稳定性                                    | https://www.kanllm.com/                                                                                |
| **真测 Ztest**             | 免费排行       | 真实性与响应质量可信度评分                                             | https://ztest.ai/                                                                                      |
| **meow 模型检测**            | 自费（自备 Key） | 指纹比对申报模型与真实线路                                             | https://meowllm.top/                                                                                   |
| **ModelTrace**           | 免费，浏览器本地   | 输出指纹验模型家族 / 版本，适合降智与路由验真                                  | https://xqy2006.github.io/ModelTrace/                                                                  |
| **禾维 AI**                | 免费检测 / 榜单  | 中转实测排名、真假、价格与在线率；亦见 [hvoyai.com](https://www.hvoyai.com/) | https://hvoy.ai/                                                                                       |
| **Folkbench**            | 免费查看 / 榜单  | 近 24h 可用率、首字延迟、价格与降智监控                                    | https://folkbench.com                                                                                  |
| **中转查**                  | 免费查看 / 榜单  | 30 家 AI API 中转站 72h 可用率监测、三榜成绩与公开比价（区分资料与实测口径）                | https://zhongzhuancha.com/transit                                                                      |
| **HLWY AI Checker**      | 开源工具       | LLM 指纹识别掺假与渠道一致性                                          | [hlwy-ai-checker](https://github.com/hanlinwenyuan/hlwy-ai-checker)                                    |
| **APIs.you**             | 目录导航       | API / 中转目录聚合                                              | https://apis.you/catalog                                                                               |
| **AI湾（中转站目录）**           | 目录导航       | 中转站收录，含延迟、可用率与评分                                          | https://aicove.net/directory                                                                           |
| **巨浪 AI**                | 免费查询       | 公开报价与来源查询（非调用检测）                                          | https://jvlangai.com/models                                                                            |
| **Proof of Observation** | 免费演示       | TEE 证明 + 验签，核上游未偷换模型或改响应                                  | [tee-attestation-demo.html](https://focuxdot.github.io/proof-of-observation/tee-attestation-demo.html) |

### 延伸阅读与开源项目

- [公益站导航](https://ldoh.105117.xyz/)：第三方资源导航
- [LDOH 仓库](https://github.com/JoJoJotarou/LDOH)：对应开源仓库
- [ai-coding-welfare](https://github.com/panxunying/ai-coding-welfare)：Claude Code / Codex 免费额度中转与公益站合集，含额度、模型、价格自动更新与一键配置脚本
- [all-api-hub](https://github.com/qixing-jk/all-api-hub)：管理中转站账号、余额、用量和密钥分发
- [awesome-claude-api](https://github.com/peter123023/awesome-claude-api)：Claude API 资源与项目汇总
