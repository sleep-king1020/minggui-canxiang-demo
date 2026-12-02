# 命轨残响｜原创卡牌策略游戏试玩版

这是一个使用 Godot 制作的原创卡牌策略游戏浏览器试玩版，供面试展示和体验。

## 试玩入口

- **[浏览器直接试玩](https://sleep-king1020.github.io/minggui-canxiang-demo/)**：推荐使用桌面版 Chrome 或 Edge，首次进入需下载约 200 MB 游戏资源。
- **[下载 Windows 试玩包](https://github.com/sleep-king1020/minggui-canxiang-demo/releases/download/v0.1.0-demo/MingGuiCanXiang-Windows-Demo.zip)**：完整解压 ZIP 后运行其中的游戏程序。

建议的体验路径：进入主菜单，选择「单机对战」，保留默认配置并开始对局。浏览器版已验证可进入卡牌对局界面。

## 项目说明

- 本仓库发布的是 Web 导出文件，网页可直接体验。
- 因 GitHub 对单个文件有大小限制，Godot 的 `.pck` 和 `.wasm` 资源被拆成多个文件；`chunked-assets.js` 会在浏览器中按顺序读取并还原。
- `LICENSE-*.txt` 保留了导出资源中所用字体的许可文本。

Windows 包 SHA-256：`2aa8f98675fcb04fdf7dc5434b594f9d17563b86b15dbb38dcd2d5e395fdc9b6`
