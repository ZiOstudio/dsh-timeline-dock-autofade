# 时间线进度条自动收起 · Timeline dock auto-fade

一个给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）0.4 用的本地界面小插件。

**做什么**：DSH 自带「时间线」插件的任务进度条，任务全部完成后会一直挂在输入框上方；装上这个插件后，进度条跑满 100% → 停 3 秒 → 用 0.6 秒淡出并收起。开始新任务（新的任务树或任务重新进行）时它自动回来。点进度条仍能打开右侧任务树，任务记录都在。

## 安装（GitHub 链接直装，装完即启用）

要求：DSH 0.4.0-rc.1 及以上、且自带的「时间线」插件处于启用状态。

1. 打开 DSH → 左侧**插件** → 右上角**添加插件**。
2. 粘贴：

   ```text
   github:ZiOstudio/dsh-timeline-dock-autofade
   ```

3. 勾选**立即启用**，确认安装。DSH 会拉取仓库并启用插件，进度条效果随即生效（若页面没刷新，重新打开一次 DSH 即可）。

也可以在**发现**标签页添加插件索引源，之后有新版本会在卡片上显示「有新版本」：

```text
git+https://github.com/ZiOstudio/dsh-timeline-dock-autofade.git
```

如果网络访问 `github.com` 不方便，索引源也可以直接填 JSON 直链：

```text
https://raw.githubusercontent.com/ZiOstudio/dsh-timeline-dock-autofade/main/index.json
```

## 怎么更新

- **发现页（带索引源）**：作者发布新版本后，卡片显示「有新版本」，点开按提示更新到最新版即可。
- **GitHub 直装**：重新在**添加插件**里粘贴同一条 `github:` 链接安装，会覆盖旧版。
- 从 npm 安装的版本（若将来发布到 npm）才会在**已安装**页出现「更新」按钮；GitHub 来源的插件更新走上面的发现页索引。

## 行为细节 / 已知限制

- 任务进行中：进度条常态显示，标题就是当前任务。
- 任务全部完成（100%）：原地显示 3 秒，随后 0.6 秒淡出并收起占位。
- 新任务出现：进度条自动回来。
- 只隐藏进度条，不删任务树；右侧「时间线」里的任务、报告、讨论都还在。
- 依赖 DSH 自带「时间线」插件的界面结构。时间线关闭时不生效；DSH 以后若改动这块界面，插件可能失效（失效时只会回到原来的「常驻显示」，不影响使用）。
- 在 Windows 关闭系统动画（减少动态效果）时也照常淡出：我们用自己的 `!important` 规则压过时间线插件自带的「减少动态效果禁用动画」。
- 需要页面刷新一次的情况：刚安装/刚更新插件时，已经打开的旧页面不会自动变，重新打开一次即可。

## 仓库结构

```text
index.js            宿主半：通过 webserver/index-inject 注入样式（主题插件同款通道）
client.js           浏览器半：同一段样式的兜底注入（按需加载）
cordis.patch.yml    把插件行插进 profile 的 bundle 补丁
locale/*.json       插件卡片的中英文标题/描述
docs/DETAIL.md      插件详情页文档
icon.svg            图标（MIT）
scripts/update-index.mjs  发布新版本时刷新 index.json（GitHub Actions 调用）
.github/workflows/  打 vX.Y.Z 标签自动更新插件市场索引
index.json          插件市场索引（format 1），指向固定提交的 Git 版本
```

## 发布新版本（维护者）

1. 改代码，更新 `package.json` 的 `version`（语义化版本）。
2. 提交并打标签：`git tag vX.Y.Z && git push origin main --tags`。
3. GitHub Actions 会自动把该标签对应的提交写进 `index.json`，发现页随即出现新版本。

## License

MIT © ZiOstudio
