---
aside: false
---

# AI 视频工具


## AI 视频工具：对比与选型

主流 AI 文生视频 / 图生视频产品速览。下表覆盖国内常用创作台与国际高质量模型入口，具体时长、分辨率与计费以各产品官网为准。

## 速览对比表

| 产品 | 厂商 | 核心定位 | 链接 |
| --- | --- | --- | --- |
| 可灵 AI | 快手 | 文 / 图生视频、动作稳定、数字人与特效 | [klingai.com](https://klingai.com) |
| 即梦 AI | 字节 | 中文理解强、口型匹配、短视频与分镜 | [jimeng.jianying.com](https://jimeng.jianying.com) |
| 海螺 AI | MiniMax | 文 / 图生视频、国产高性价比 | [hailuoai.com](https://hailuoai.com) |
| 通义万相 | 阿里 | 图生视频、与万相生图同一生态 | [万相视频创作](https://tongyi.aliyun.com/wanxiang/videoCreation) |
| Vidu | 生数科技 | 长时长、高一致性、参考视频生成 | [vidu.com](https://www.vidu.com/zh) |
| 智谱清影 | 智谱 | 快速生成短片、支持 API 调用 | [chatglm.cn/video](https://chatglm.cn/video) |
| Sora | OpenAI | 电影感叙事、物理与镜头运动 | [sora.com](https://sora.com) |
| Runway | Runway | Gen-4 视频生成、专业剪辑工作流 | [runway.com](https://runway.com) |
| Google Veo | Google | 高写实视频、DeepMind 视频模型 | [labs.google/veo](https://labs.google/veo) |
| Pika | Pika | 轻量创意、特效与风格化短片 | [pika.art](https://pika.art) |
| 腾讯智影 | 腾讯 | 数字人播报、模板化短视频剪辑 | [zenvideo.qq.com](https://zenvideo.qq.com) |
| WorkRally | 腾讯 | 漫剧视频创作全流程（脚本 → 分镜 → 成片） | [workrally.qq.com](https://workrally.qq.com/) |
| OiiOii | OiiOii | 专业视频创作 Agent（多 Agent 协作：剧本 → 分镜 → 剪辑成片） | [oiioii.tv/zh](https://www.oiioii.tv/zh) |
| LibTV | LiblibAI | 专业视频创作（无限画布 + 节点工作流；人类画布 / Agent Skills 双入口） | [libtv.com](https://www.libtv.com/) |
| 火山短剧 | 火山引擎 | AIGC 短剧一站式创作（剧本 → 资产设定 → 分镜 → 成片） | [volcengine.com/product/dramart](https://www.volcengine.com/product/dramart) |
| VibeKnow | 石榴 AI | 文档 / PPT / 网页一键成知识视频（脚本、分镜、配音） | [vibeknow.com](https://vibeknow.com/) |
| 闪剪 | 闪剪 | 数字人口播、图文转视频 | [shanjian.tv](https://shanjian.tv) |

## 开源项目

本地部署、自动化流水线与 Agent 制片方案，与上文 SaaS 文生视频产品互补。站内相关条目见 [Skills · 视频制作](/agent/skills.html)、[Cursor 实践 · Skills](/practice/cursor.html)。

| 项目 | 核心定位 | 链接 |
| --- | --- | --- |
| MoneyPrinterTurbo | 主题 / 关键词一键生成高清短视频（脚本、素材、字幕、配乐、成片） | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) |
| OpenMontage | Agent 全流程视频制片（pipeline + 700+ 技能 / 知识文件） | [calesthio/OpenMontage](https://github.com/calesthio/OpenMontage) |
| rea-video | Agent 逐镜逆向：判别实拍 / AI / 代码，给出复刻方案（VIDEO.md） | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) |
| article2media | Agent Skill：文章 / 视频（抖音、B 站、YouTube）→ 小红书图文、杂志长图、公众号排版、AI 配音口播短视频 | [threerocks/article2media](https://github.com/threerocks/article2media) |
| manju-laoli-skill | Agent Skill：漫剧 / 短剧 AIGC 全流程（剧本 → 资产 → 分镜 → Seedance 投喂提示词） | [lixiaoxiao9888-create/manju-laoli-skill](https://github.com/lixiaoxiao9888-create/manju-laoli-skill) |
| video-talkcraft | Agent Skill：口播稿 + 配音 → Remotion 动效解说成片（字级同步、动效配方卡） | [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) |
| html-explainer | Agent Skill：主题 → HTML 画面 + 配音字幕 → 本地确定性 MP4（无需文生视频模型） | [OneMoh/html-explainer](https://github.com/OneMoh/html-explainer) |
| jacky-motion | 口播稿 + SRT → 可录屏的 16:9 自动播放 HTML | [Jackywxsz/jacky-motion](https://github.com/Jackywxsz/jacky-motion) |
| remotion-video-toolkit | Agent Skill：生成 16:9 MP4 教程视频 | [shreefentsar/remotion-video-toolkit](https://github.com/shreefentsar/remotion-video-toolkit) |
| remotion-dev/skills | Remotion 官方 Skills：用代码创作视频内容 | [remotion-dev/skills](https://github.com/remotion-dev/skills) |
| Motion | React / JS / Vue 动画库（原 Framer Motion），附 Agent Skill 与 MCP 文档检索 | [motiondivision/motion](https://github.com/motiondivision/motion) |
| Open Artifact | Agent 产出可打开、可编辑的短动画等作品（本地优先、不挑 Agent；可导出 MP4） | [openartifact.net/zh](https://openartifact.net/zh/) |
| VideoCaptioner | 开源 LLM 字幕助手：语音识别 → 智能断句 / 优化 → 翻译 → 视频合成（MIT） | [videocaptioner.cn](https://www.videocaptioner.cn/) |

## 选型建议

1. **国内日常创作**：可灵、即梦、海螺 — 中文提示与短视频场景覆盖广，上手成本低。
2. **图生视频 / 一致性**：Vidu、通义万相 — 适合产品展示、分镜延续与参考图驱动。
3. **国际高质量 / 电影感**：Sora、Runway、Veo — 镜头语言与物理表现更强，通常需订阅或 API。
4. **数字人 / 口播 / 知识视频 / 漫剧 / 短剧**：腾讯智影、闪剪（模板化口播）；VibeKnow（文档 / PPT / 网页转知识视频）；WorkRally（漫剧全流程）；OiiOii（专业视频 / 动画创作 Agent）；LibTV（无限画布 + Agent Skills，剧本 → 分镜 → 成片）；火山短剧（企业级短剧全流程，Seedance）— 不等同于生成式文生视频。
5. **开源自建 / 自动化**：MoneyPrinterTurbo（一键短视频流水线）、OpenMontage（Agent 制片）；学结构再复刻看 rea-video（逐镜逆向 → VIDEO.md）；图文 / 口播多平台分发看 article2media；漫剧 / 短剧投喂 Seedance 看 manju-laoli-skill；口播动效看 video-talkcraft，主题讲解 HTML→MP4 看 html-explainer / jacky-motion / Remotion Skills；Agent 可编辑短动画作品看 Open Artifact；字幕识别 / 断句 / 翻译看 VideoCaptioner。
