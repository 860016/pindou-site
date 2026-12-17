# 1K拼豆图纸实验室 · 项目介绍官网

> 一颗豆子的完整指南 —— 1K拼豆图纸实验室（Fuse Beads）的项目介绍官网
>
> 项目官网：https://pd.bestu.top/ · 源码仓库：https://github.com/860016/pindou-lab

![版本](https://img.shields.io/badge/version-v1.2.8-ff6b83?style=flat-square)
![协议](https://img.shields.io/badge/license-MIT-1fb8a6?style=flat-square)
![技术栈](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-8b7cf6?style=flat-square)
![依赖](https://img.shields.io/badge/dependencies-none-ffc247?style=flat-square)

一个零依赖的静态介绍站点，系统讲解拼豆的原理、材料工具、制作流程、熨烫技术、调整修复与常见问题，并内置一个可在浏览器里直接玩的 14×14 虚拟拼豆板。

## 功能

- **认识拼豆**：原理、特点、5mm / 2.6mm / 异形豆规格对比
- **材料工具**：颗粒、底板、熨斗、熨烫纸、镊子、图纸色卡
- **制作流程**：选图 → 备豆 → 摆豆 → 核对 → 熨烫 → 压平冷却
- **熨烫技术**：参数表、正面/反面/双面熨对比、轻熨/标准/重熨质感示意
- **调整修复**：七类常见问题的处理方法，以及立体拼豆进阶玩法
- **在线试拼**：选色、拖动铺色、右键擦除、熔合程度切换、镜像、示例与清空
- **开源信息**：版本号、发布日期、许可证、更新日志与仓库链接集中展示

全部视觉由 CSS 绘制，不依赖图片素材、字体 CDN 或第三方 JavaScript 库。

## 快速开始

直接双击 `index.html` 即可浏览。若要用本地服务器预览：

```bash
cd pindou-site
python -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 目录结构

```
pindou-site/
├── index.html        # 页面结构与内容
├── styles.css        # 样式与响应式布局
├── script.js         # 交互逻辑与项目元数据（PROJECT）
├── README.md         # 项目说明
├── CHANGELOG.md      # 更新日志
├── CONTRIBUTING.md   # 贡献指南
├── LICENSE           # MIT 协议
├── .gitignore        # Git 忽略规则
└── .nojekyll         # GitHub Pages 静态文件标记
```

## 版本信息

| 项目 | 内容 |
| --- | --- |
| 当前版本 | v1.2.8（与项目本体版本对齐） |
| 更新日期 | 2026-12-17 |
| 开源协议 | MIT License |
| 技术栈 | 原生 HTML / CSS / JavaScript |
| 外部依赖 | 无 |
| 项目官网 | https://pd.bestu.top/ |
| 源码仓库 | https://github.com/860016/pindou-lab |
| 部署方式 | 静态托管 / GitHub Pages |

版本号、日期、协议、官网与仓库地址统一维护在 `script.js` 顶部的 `PROJECT` 对象中；页面导航、开源信息区和页脚会自动同步。

## 发布到 GitHub

1. 登录 GitHub CLI（或使用网页端创建仓库）：

   ```bash
   gh auth login
   ```

2. 进入本站目录并初始化提交：

   ```bash
   cd pindou-site
   git init
   git add .
   git commit -m "feat: 拼豆研究所 v1.0.0 首发"
   ```

3. 创建公开仓库并推送：

   ```bash
   gh repo create pindou-site --public --source=. --remote=origin --push
   ```

4. 开启 GitHub Pages：仓库 **Settings → Pages → Build and deployment**，Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`，保存。

5. 把 `script.js` 中 `PROJECT.repo` 改成你的仓库地址，例如：

   ```js
   repo: 'https://github.com/your-name/pindou-site'
   ```

   改完提交推送后，页面上的“查看 GitHub 仓库”链接会自动生效。

6. 如果使用自定义域名，在根目录添加 `CNAME` 文件写入域名，并在 Pages 设置中填写同一域名。

## 参与贡献

欢迎提交 Issue 或 Pull Request，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

本项目以 [MIT License](LICENSE) 开源，可自由使用、修改与再发布，请保留版权声明。

## 更新日志

详见 [CHANGELOG.md](CHANGELOG.md)。
