# MewLog · 测测你的性格像哪种猫（Butter Hatch 版）

打开网页就能用的 20 题猫格性格测试小应用，严格遵循 [DESIGN.md](./DESIGN.md)（Butter Hatch 手账风格）设计：

- **黄油纸底与钢笔排线插画**：`#F0EAD8` 纸张底色、`#F7F5EC` 报告折页、`#FDFCF7` 倾斜贴纸卡、偏位黄油 `#F8E098` 套印与瓶绿 `#218871` 实时信号。
- **20 道生活微观察**：分为「晨间唤醒 / 社交试探 / 独处时光 / 情绪本能」4 个章节，动态校准四维性格轴（亲密黏人、脑洞猎奇、表达张力、随性松弛）。
- **12 种独立手绘猫格档案**：布偶猫、橘猫、奶牛猫、英短蓝猫、暹罗猫、三花猫、狸花猫、玄猫、美短虎斑、缅因猫、无毛猫、矮脚猫，采用双线钢笔抖动描边，支持图鉴筛选与好友分享链接识别。
- **双猫默契测试（144 种组合）**：支持任意挑选两只猫实时计算默契指数、贴贴同步率、脑洞共振度、情绪互补值与相处实况，并一键生成双猫默契海报。
- **零后端、零依赖**：答题草稿与已完成结果隔离保存，支持手账自定义署名实时印在海报上，并适配 iOS 微信 / Safari 高清 PNG 导出。

## 本地直接打开预览

直接双击根目录的 `index.html` 即可在浏览器中使用（手机预览可在浏览器按 `F12` 切换手机模拟视图）。

## 免费上线，发链接给别人用（1 分钟）

由于本项目是纯静态网页（无需服务器、无需构建工具），任选以下任一免费平台即可上线：

1. **Cloudflare Pages（推荐，国内访问较稳）**
   - 打开 [dash.cloudflare.com](https://dash.cloudflare.com/) → `Workers & Pages` → `Create` → `Pages` → `Upload assets`
   - 把整个 `cat-personality-test` 文件夹直接拖进去上传，几秒钟后就会生成一个公开访问网址。
2. **Vercel / Netlify / GitHub Pages**
   - 将整个文件夹上传至 GitHub 仓库，在 Vercel、Netlify 或仓库 Settings → Pages 中一键发布即可。

## 目录结构

```text
cat-personality-test/
├── DESIGN.md              # Butter Hatch 视觉设计规范
├── refs/butter-hatch.jpg  # 风格参考图
├── index.html             # 网页入口
├── css/
│   ├── tokens.css         # 统一 Butter Hatch Design Tokens
│   └── styles.css         # 移动端组件与排版样式
└── js/
    ├── data.js            # 20 道测试题、四维计分引擎与 12 种猫格档案
    ├── illustrations.js   # 手绘钢笔线稿、-57°排线与偏位黄油矢量插画
    ├── poster.js          # 高清结果海报 Canvas 生成器
    └── app.js             # 页面路由、本地进度保存与交互逻辑
```
