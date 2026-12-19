/* 由 xiumu-site/data/projects.json + GitHub README 生成，勿手改 */
window.XIUMU={
 "site": {
  "name": "xiumu",
  "domain": "xiumu.com",
  "github": "https://github.com/lyinet",
  "handle": "lyinet",
  "bio": "做一点自己会用的工具，每天在公众号写和 AI 有关的内容。"
 },
 "hero": {
  "title": [
   "让想法，",
   "长出生命。"
  ],
  "lede": "做一点自己会用的工具，每天在公众号写和 AI 有关的内容。"
 },
 "about": {
  "lede": "先给自己做，<span class=\"dim\">本地、离线、每天打开。</span>大多用 Rust 写在 Mac 上；剩下的时间写公众号，讲 AI。",
  "stack": [
   "Rust",
   "Tauri",
   "React",
   "SQLite",
   "Python",
   "TypeScript"
  ],
  "steps": [
   {
    "num": "01",
    "title": "先给自己做",
    "body": "每一件都从自己的麻烦开始：听不清的分轨、找不到的文件、截不好的一张图。用得上，才做得下去。"
   },
   {
    "num": "02",
    "title": "本地、离线、每天打开",
    "body": "数据留在本机，不登录、不联网也能用。做得久了，它就成了每天都会打开的东西。"
   },
   {
    "num": "03",
    "title": "其余的写公众号",
    "body": "剩下的时间写和 AI 有关的内容，把做东西时踩过的坑记下来。"
   }
  ]
 },
 "works": [
  {
   "id": "stemscribe",
   "name": "StemScribe",
   "cat": "音乐练习",
   "ver": "v0.15.1.0",
   "rel": "https://github.com/lyinet/stemscribe/releases",
   "tagline": "让 AI 生成的歌，听起来像录音棚做出来的。",
   "desc": "智能诊断、分轨逐轨修复、母带到 -14 LUFS、24-bit 导出，外加扒谱、和弦、练习，全部在本机离线完成。",
   "platform": "macOS / Windows",
   "lang": "Rust",
   "meta": [
    "Tauri + Rust + React",
    "v0.15.1.0",
    "Windows 移植"
   ],
   "links": [
    {
     "label": "下载最新版",
     "href": "https://github.com/lyinet/stemscribe/releases/latest",
     "primary": true
    },
    {
     "label": "源码",
     "href": "https://github.com/lyinet/stemscribe"
    }
   ],
   "closed": false,
   "image": {
    "src": "assets/img/stem-falling.w.jpg",
    "srcset": "assets/img/stem-falling-640.webp 640w, assets/img/stem-falling-1200.webp 1200w",
    "alt": "StemScribe 练习模式截图：分轨波形与下落音符",
    "w": 1200,
    "h": 750,
    "caption": "README 截图 · 练习模式"
   },
   "icon": {
    "img": "assets/img/stem-icon-128.png",
    "scale": 0.74
   },
   "accent": "#AEE9FF",
   "feats": [
    {
     "t": "一键修复音质",
     "b": "诊断响度、动态、真峰值、高频截止与刺耳峰，再分轨逐轨修复，母带到 −14 LUFS。"
    },
    {
     "t": "AI 四轨分离",
     "b": "分出人声、鼓组、贝斯、伴奏，每轨可独立静音、独奏、调音量。"
    },
    {
     "t": "自动扒谱",
     "b": "任意音轨转 MIDI，可切五线谱 / 吉他谱 / 简谱，导出 MIDI、MusicXML、PDF。"
    },
    {
     "t": "练习模式",
     "b": "变速不变调、A-B 循环、瀑布流跟弹与麦克风 / MIDI 跟弹打分。"
    },
    {
     "t": "全部本地离线",
     "b": "模型与音频都在你的 Mac 上处理，不上传、不追踪。"
    }
   ],
   "install": [
    "# 从 Releases 下载 dmg，拖进「应用程序」",
    "# 首次打开若提示「无法验证开发者」：",
    "# 系统设置 → 隐私与安全性 → 仍要打开"
   ],
   "req": "macOS 13 Ventura 及以上 · Apple Silicon（M1–M4）· 建议 8 GB 内存以上"
  },
  {
   "id": "lumen-finder",
   "name": "Lumen Finder",
   "cat": "文件检索",
   "ver": "v0.9.0",
   "rel": "https://github.com/lyinet/lumen-finder/releases/tag/v0.9.0",
   "tagline": "散落各处的文件，一次全部找回来。",
   "desc": "Find any file on your Mac in milliseconds。只记得名字里的两个字、拼音首字母，或者文件里写过的一句话，都能找到。v0.9 收录 Dropbox、OneDrive 等云盘同步文件夹，搜索不分重音。",
   "platform": "macOS",
   "lang": "Rust",
   "meta": [
    "Rust + Tauri + SQLite FTS5",
    "v0.9",
    "Homebrew cask"
   ],
   "links": [
    {
     "label": "查看项目",
     "href": "https://github.com/lyinet/lumen-finder",
     "primary": true
    }
   ],
   "closed": false,
   "image": {
    "src": "assets/img/lumen-timeline.w.jpg",
    "srcset": "assets/img/lumen-timeline-640.webp 640w, assets/img/lumen-timeline-1100.webp 1100w",
    "alt": "Lumen Finder 时间线视图截图",
    "w": 1100,
    "h": 708,
    "caption": "README 截图 · 时间线"
   },
   "icon": {
    "img": "assets/img/lumen-icon-crop.png",
    "scale": 0.74
   },
   "accent": "#A2B2FF",
   "feats": [
    {
     "t": "中文与拼音搜索",
     "b": "`合同`、`hetong`、`ht` 都能命中，任意子串匹配。"
    },
    {
     "t": "正文搜索",
     "b": "读取 Word、PDF、Markdown、PPT、Excel、EPUB 里的文字，直接定位到写了那句话的文档。"
    },
    {
     "t": "云盘同步文件夹",
     "b": "Dropbox、OneDrive、Google Drive、坚果云等收录在内，没下载到本机的也能搜到。"
    },
    {
     "t": "时间线视图",
     "b": "按月份回看所有文件，一眼看出每个月由哪些类型组成。"
    },
    {
     "t": "完全离线",
     "b": "索引只存在这台 Mac 上，不上传、无遥测。"
    }
   ],
   "install": [
    "brew tap lyinet/lumen-finder https://github.com/lyinet/lumen-finder",
    "brew install --cask lumen-finder"
   ],
   "req": "macOS 11 或更高版本"
  },
  {
   "id": "lumora",
   "name": "Lumora",
   "cat": "截图与录屏",
   "ver": "v0.7.0（early alpha）",
   "rel": "https://github.com/lyinet/lumora/releases/tag/v0.7.0",
   "tagline": "Capture, beautifully.",
   "desc": "原生 macOS 截图与录屏，Rust 写在 AppKit、Core Animation 和 ScreenCaptureKit 上：框选、标注、OCR、钉图、录屏和字幕。",
   "platform": "macOS",
   "lang": "Rust",
   "meta": [
    "early alpha v0.7",
    "菜单栏 App",
    "macOS 14+"
   ],
   "links": [
    {
     "label": "查看项目",
     "href": "https://github.com/lyinet/lumora",
     "primary": true
    }
   ],
   "closed": false,
   "image": {
    "src": "assets/img/lumora-hero.w.jpg",
    "srcset": "assets/img/lumora-hero-640.webp 640w, assets/img/lumora-hero-1200.webp 1200w",
    "alt": "Lumora README 插画：框选浮层、尺寸标签与像素放大镜",
    "w": 1200,
    "h": 600,
    "caption": "README 插画 · 框选浮层"
   },
   "icon": {
    "img": "assets/img/lumora-logo.svg",
    "scale": 0.74
   },
   "accent": "#F6B8D6",
   "feats": [
    {
     "t": "框选截图",
     "b": "屏幕在选区时冻结，画面不会变；实时显示尺寸与像素放大镜下的十六进制颜色。"
    },
    {
     "t": "Quick Access",
     "b": "每次截图落进左下角一张玻璃卡片，可复制、保存、钉住、删除，或直接拖进 Slack、邮件与访达。"
    },
    {
     "t": "钉图",
     "b": "把截图浮在窗口上方当参照：滚动缩放，⌥ 滚动调透明度，双击或 Esc 关闭。"
    },
    {
     "t": "录屏",
     "b": "区域或全屏录到 H.264 / HEVC，30 或 60 fps，可带系统声音与麦克风。"
    }
   ],
   "install": [
    "# 从 Releases 下载 Lumora-<version>.dmg，拖进「应用程序」",
    "# 当前为 ad-hoc 签名，首次启动需在隐私与安全性里允许"
   ],
   "req": "macOS 14+"
  },
  {
   "id": "newmud",
   "name": "侠客行",
   "cat": "文字世界",
   "ver": "未发布版本号",
   "rel": null,
   "tagline": "NPC 由大语言模型驱动的中文武侠 MUD。",
   "desc": "每个 NPC 有独立的性格、情感、长期记忆和人际关系；ECS 架构，浏览器 WebSocket 直连。没有 API 密钥时用 Mock 规则引擎也能玩。",
   "platform": "AI-MUD",
   "lang": "Rust",
   "meta": [
    "hecs ECS",
    "WebSocket",
    "SQLite",
    "OpenAI 兼容"
   ],
   "links": [
    {
     "label": "查看项目",
     "href": "https://github.com/lyinet/newmud",
     "primary": true
    }
   ],
   "closed": false,
   "image": null,
   "icon": {
    "gl": "侠"
   },
   "accent": "#FFD2B8",
   "feats": [
    {
     "t": "AI 驱动的 NPC",
     "b": "由 LLM 实时决策，拥有独立人格、情感状态、长期记忆和人际关系。"
    },
    {
     "t": "完整的武侠系统",
     "b": "战斗、武功修炼、门派拜师、采集制造、拍卖交易、任务系统。"
    },
    {
     "t": "ECS 架构",
     "b": "基于 hecs，玩家和 NPC 共享同一套组件与命令处理。"
    },
    {
     "t": "双模式 AI",
     "b": "Mock 规则引擎无需 API 密钥；LLM 模式兼容 OpenAI API。"
    }
   ],
   "install": [
    "git clone https://github.com/lyinet/newmud",
    "cd newmud && cp config/game.toml.example config/game.toml",
    "cargo build --workspace",
    "cargo run -p mud-server   # 浏览器打开 http://localhost:8080"
   ],
   "req": "Rust 1.75+ · 现代浏览器（WebSocket）"
  },
  {
   "id": "mud-world",
   "name": "九地点世界",
   "cat": "文字世界",
   "ver": "未发布版本号",
   "rel": null,
   "tagline": "事件溯源、可确定性回放的文字世界。",
   "desc": "9 个地点、31 位 NPC 自主行动，模型只负责台词。世界状态是一串只追加的事件，同一个种子、同一串输入，回放出同一个世界。不需要模型 key、GPU 或外部数据库。",
   "platform": "文字世界",
   "lang": "Python",
   "meta": [
    "事件溯源",
    "SplitMix64",
    "9 地点 / 31 NPC"
   ],
   "links": [
    {
     "label": "查看项目",
     "href": "https://github.com/lyinet/mud-world",
     "primary": true
    }
   ],
   "closed": false,
   "image": null,
   "icon": {
    "gl": "九"
   },
   "accent": "#A7A0E4",
   "feats": [
    {
     "t": "世界状态是一串事件",
     "b": "events.sqlite 只追加，WorldState 是可随时重建的投影。"
    },
    {
     "t": "确定性随机",
     "b": "引擎只用 SplitMix64；同一个种子、同一串输入，回放出同一个世界。"
    },
    {
     "t": "NPC 自主行动",
     "b": "修炼、开店、接委托、结婚都由世界自走推进，不依赖玩家在线。"
    },
    {
     "t": "模型只负责台词",
     "b": "生成的对话写入 dialogue_aside.jsonl，不进入事件序列，也不改世界哈希。"
    }
   ],
   "install": [
    "cd world-sim",
    "./start.sh   # 首次运行会建 .venv、装依赖、生成种子世界"
   ],
   "req": "Python 3.10+"
  },
  {
   "id": "tokenglow",
   "name": "Tokenglow",
   "cat": "用量看板",
   "ver": "v3.5.0",
   "rel": "https://github.com/lyinet/tokenglow/releases/tag/v3.5.0",
   "tagline": "每个 AI 编程工具花掉的 token，摊在一张本地看板上。",
   "desc": "读取 Claude Code、Codex、Gemini CLI、DeepSeek 等 13 种工具写在本机的日志，把 token、按标价折算的费用、缓存命中、52 周热力图和预算环放进一个约 5 MB 的单文件程序里。只读数字，不读提示词，不联网。",
   "platform": "macOS / Linux / Windows",
   "lang": "Rust",
   "meta": [
    "Rust · 单文件 ~5 MB",
    "v3.5.0",
    "13 种工具"
   ],
   "links": [
    {
     "label": "下载最新版",
     "href": "https://github.com/lyinet/tokenglow/releases/latest",
     "primary": true
    },
    {
     "label": "源码",
     "href": "https://github.com/lyinet/tokenglow"
    }
   ],
   "closed": false,
   "image": {
    "src": "assets/img/tokenglow-share.w.jpg",
    "srcset": "assets/img/tokenglow-share-640.webp 640w, assets/img/tokenglow-share-1200.webp 1200w",
    "alt": "Tokenglow 分享卡：本月 8.10 亿 tokens、缓存命中 93.8% 与各工具占比",
    "w": 1200,
    "h": 630,
    "caption": "README 分享卡 · 本月用量"
   },
   "icon": {
    "gl": "量"
   },
   "accent": "#F0ABFC",
   "feats": [
    {
     "t": "一张看板看全部",
     "b": "13 种 AI 编程工具的 token 与按标价折算的费用，按工具、模型、项目分组。"
    },
    {
     "t": "缓存看得见",
     "b": "命中率、从缓存读了多少、缓存省下了多少钱。"
    },
    {
     "t": "52 周热力图与预算环",
     "b": "年度活动热力图、近 60 天视图、按模型的费用拆分。"
    },
    {
     "t": "单文件约 5 MB",
     "b": "SQLite 与 zstd 内置，仪表盘与字体都编译进二进制。"
    },
    {
     "t": "只读数字",
     "b": "不读提示词、不写回任何工具的数据、不联网。"
    }
   ],
   "install": [
    "curl -fsSL https://raw.githubusercontent.com/lyinet/tokenglow/main/install.sh | sh",
    "tokenglow"
   ],
   "req": "macOS 11+ · Linux（静态二进制）· Windows 10+"
  },
  {
   "id": "lumen",
   "name": "Lumen",
   "cat": "写作",
   "ver": "v0.6.0",
   "rel": null,
   "tagline": "一个安静的 Markdown 编辑器，打字的地方就是排好版的样子。",
   "desc": "文件在磁盘上就是普通的 .md，不锁格式、不要账号。所见即所得、KaTeX 公式、Mermaid 图表边打边渲染，还有版本历史、[[双链]] 反向链接，以及可自选模型的 AI 写作助手。",
   "platform": "macOS",
   "lang": "Rust",
   "meta": [
    "Rust + Tauri 2",
    "v0.6.0",
    "Apple Silicon"
   ],
   "links": [],
   "closed": true,
   "image": {
    "src": "assets/img/lumen-editor.w.jpg",
    "srcset": "assets/img/lumen-editor-640.webp 640w, assets/img/lumen-editor-1200.webp 1200w",
    "alt": "Lumen Markdown 编辑器截图：欢迎文档与实时排版",
    "w": 1200,
    "h": 769,
    "caption": "README 截图 · 欢迎文档"
   },
   "icon": {
    "gl": "写"
   },
   "accent": "#C7D2FE",
   "feats": [
    {
     "t": "打字的地方就是排好版的样子",
     "b": "所见即所得，文件在磁盘上始终是干净的 .md。"
    },
    {
     "t": "公式与图表",
     "b": "KaTeX 公式、Mermaid 图表边打边渲染。"
    },
    {
     "t": "版本历史与双链",
     "b": "[[双链]] 反向链接，随时翻回任何一版。"
    },
    {
     "t": "可自选模型的写作助手",
     "b": "接自己的模型，不用绑定账号。"
    }
   ],
   "install": [],
   "req": "macOS · Apple Silicon"
  },
  {
   "id": "glance",
   "name": "Glance",
   "cat": "屏幕翻译",
   "ver": "v0.99.0（RC）",
   "rel": null,
   "tagline": "框选屏幕上的英文，它替你翻译，也替你记住遇见的词。",
   "desc": "住在菜单栏里的翻译工具：Apple Vision 离线识别屏幕上的任意区域，再由你自己的 OpenAI 兼容模型流式翻译。生词住进「遇见本」，下次再遇见时，它把最初出现的原句还给你。安装包约 4.6 MB。",
   "platform": "macOS",
   "lang": "Rust",
   "meta": [
    "Rust + Tauri 2",
    "v0.99.0",
    "macOS 11+"
   ],
   "links": [
    {
     "label": "查看项目",
     "href": "https://github.com/lyinet/glance",
     "primary": true
    }
   ],
   "closed": false,
   "image": {
    "src": "assets/img/glance-hero.w.jpg",
    "srcset": "assets/img/glance-hero-640.webp 640w, assets/img/glance-hero-1200.webp 1200w",
    "alt": "Glance 瞥译 README 插画：框选翻译、词典浮层与遇见本",
    "w": 1200,
    "h": 413,
    "caption": "README 插画 · 框选翻译"
   },
   "icon": {
    "gl": "译"
   },
   "accent": "#A5F3FC",
   "feats": [
    {
     "t": "框选翻译与词典",
     "b": "⌘⇧1 框选任意区域，Apple Vision 离线识别，再由你自己的模型流式翻译。"
    },
    {
     "t": "字幕镜 Live Lens",
     "b": "⌘⇧3 框一次字幕区域，之后持续跟译视频与直播；画面没变不 OCR，字幕没变不翻译。"
    },
    {
     "t": "遇见本",
     "b": "查过的词自动收进，词形还原、来源 App 与原始句子都记住。"
    },
    {
     "t": "多模型方案",
     "b": "OpenAI、DeepSeek、硅基流动、本机 Ollama / LM Studio 随切随译。"
    }
   ],
   "install": [
    "xcode-select --install",
    "cargo install tauri-cli --version \"^2\" --locked",
    "git clone https://github.com/lyinet/glance && cd glance",
    "./scripts/package-check.sh --bundle"
   ],
   "req": "macOS 11+（Apple Silicon / Intel）"
  }
 ],
 "tools": [
  {
   "id": "worklog",
   "name": "工作簿",
   "tagline": "拿起手机、打一句、回车，3 秒记一条。",
   "desc": "离线优先，数据只在本机。Capacitor + React 19 + IndexedDB。",
   "platform": "Android · PWA",
   "lang": "TypeScript",
   "icon": {
    "gl": "簿"
   },
   "meta": [
    "v1.3.0"
   ]
  },
  {
   "id": "zhouyi-xianting",
   "name": "周易仙庭",
   "tagline": "起一卦、解一卦，写出仙庭风格的生图 / 视频提示词。",
   "desc": "条件 → 起卦 → 解卦 → 提示词 → 发布文案。",
   "platform": "agent skill",
   "lang": "Python",
   "icon": {
    "gl": "卦"
   },
   "meta": []
  },
  {
   "id": "prompt",
   "name": "Prompt",
   "tagline": "AI 提示词收集与管理。",
   "desc": "文字、图片、视频三类提示词，分类、搜索、示例图。Next.js 15 + Prisma。",
   "platform": "Next.js 15",
   "lang": "TypeScript",
   "icon": {
    "gl": "词"
   },
   "meta": []
  },
  {
   "id": "audio-effects",
   "name": "audio-effects",
   "tagline": "为代码讲解视频生成教学旁白。",
   "desc": "Qwen TTS、Gemini Flash TTS、Seed Audio，按密钥自动选。",
   "platform": "TTS",
   "lang": "Python",
   "icon": {
    "gl": "声"
   },
   "meta": []
  },
  {
   "id": "magpie-usage-page",
   "name": "用量看板",
   "tagline": "把 magpie 网关记下的 AI 用量摊成一张看板。",
   "desc": "",
   "platform": "magpie 插件",
   "lang": "JavaScript",
   "icon": {
    "gl": "看"
   },
   "meta": []
  },
  {
   "id": "gecheng",
   "name": "格城",
   "tagline": "在 Mac 上铺路、划区、建水电的轻量城市建造游戏。",
   "desc": "",
   "platform": "开发中 · v0.0.0.1",
   "lang": "Rust",
   "icon": {
    "gl": "格"
   },
   "meta": []
  }
 ]
};
