# 更新日志

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 规范，版本号采用语义化版本（SemVer），并与项目本体 `pindou-lab` 的版本号对齐。

## [v1.2.8] - 2026-12-17

### 变更

- 版本号与项目本体打包版本对齐至 v1.2.8

## [v1.2.7] - 2026-12-17

### 变更

- 项目名称统一为「1K拼豆图纸实验室」（导航品牌、页脚、版权、元数据与站点标题）
- 版本号与项目本体对齐至 v1.2.7

## [v1.2.6] - 2026-12-17

### 变更

- 开源信息区仓库地址由误建的 `pindou-site` 更正为项目本体 `https://github.com/860016/pindou-lab`
- 版本号与项目本体对齐至 v1.2.6
- 新增项目官网入口 `https://pd.bestu.top/`，在开源信息区、导航按钮与页脚同步展示
- 元数据统一由 `script.js` 的 `PROJECT` 对象注入（新增 `site` 字段）

## [v1.0.0] - 2026-12-16

### 新增

- 拼豆介绍官网首个公开版本
- 认识拼豆、材料工具、制作流程、熨烫技术、调整修复、常见问题等完整内容板块
- 14×14 在线虚拟拼豆板：8 色调色板、拖动铺色、右键擦除、四档熔合程度、水平镜像、示例图案与清空
- 立体拼豆进阶玩法与安全提示
- 响应式布局，适配桌面与移动设备
- 版本信息与开源信息区，版本号、日期、协议、仓库地址可在 `script.js` 一处维护
- 项目开源文件：README、LICENSE（MIT）、CONTRIBUTING、.gitignore、.nojekyll

### 技术说明

- 纯静态实现，使用原生 HTML / CSS / JavaScript
- 视觉元素由 CSS 绘制，无外部图片、字体或脚本依赖
- 可直接双击打开，或使用任意静态服务器托管

[v1.2.8]: https://github.com/860016/pindou-lab/releases/tag/v1.2.8
[v1.2.7]: https://github.com/860016/pindou-lab/releases/tag/v1.2.7
[v1.2.6]: https://github.com/860016/pindou-lab/releases/tag/v1.2.6
[v1.0.0]: https://github.com/860016/pindou-lab/releases/tag/v1.0.0
