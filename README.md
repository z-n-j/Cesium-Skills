# Cesium Skills — Agent Skill

[English](#cesium-skills--agent-skill) · [中文](#cesium-skills--agent-skill中文)

An Agent Skill for **native CesiumJS 1.142** examples.

Works with Cursor, Codex, Claude, and other Agent Skills–compatible tools. Helps generate Viewer, imagery, terrain, 3D Tiles, materials, and effects using native `Cesium.*` APIs.

**Website:** [https://opencesium.github.io/Cesium-Skills/](https://opencesium.github.io/Cesium-Skills/) — one-stop hub to get & install community Cesium Skills.

Upstream examples: [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples) · Docs: [CesiumJS RefDoc](https://cesium.com/learn/cesiumjs/ref-doc/)

---

## Directory layout

```text
Cesium-Skills/
├── SKILL.md              # Skill entry (required)
├── README.md
├── catalog.md            # Feature routing
├── patterns.md           # Common patterns
├── migration.md          # API migration notes
├── webgl2.md             # WebGL2 shader notes
├── templates.md          # Page skeletons
├── examples.md
├── scripts/              # Reusable JS (Viewer, ripple, dynamic wall, etc.)
└── examples/             # ~185 demo scripts
```

---

## Setup

Copy this repo (or clone it) into the path below as `cesium-skills`. Make sure `.../cesium-skills/SKILL.md` exists (no extra nesting).

| Tool | Project | User |
|------|---------|------|
| **Cursor** | `.cursor/skills/cesium-skills/` | `~/.cursor/skills/cesium-skills/` |
| **Codex** | `.agents/skills/cesium-skills/` | `~/.agents/skills/` or `~/.codex/skills/` |
| **Claude** | `.claude/skills/cesium-skills/` | `~/.claude/skills/cesium-skills/` |

```bash
# Example: Cursor, project-level
# Windows:  Copy-Item -Recurse .\Cesium-Skills your-project\.cursor\skills\cesium-skills
# macOS/Linux:  mkdir -p your-project/.cursor/skills && cp -R Cesium-Skills your-project/.cursor/skills/cesium-skills
```

Restart the tool or start a new chat after copying. Usage:

- Cursor / Claude: say “use cesium-skills” or open `/skills`
- Codex: ask for Cesium work implicitly, or use `$cesium-skills` / `/skills`

---

## Links

- **Repo:** [https://github.com/OpenCesium/Cesium-Skills](https://github.com/OpenCesium/Cesium-Skills)
- **Website:** [https://opencesium.github.io/Cesium-Skills/](https://opencesium.github.io/Cesium-Skills/)
- [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples)
- [CesiumJS docs](https://cesium.com/learn/cesiumjs/ref-doc/)
- [Cursor Skills](https://cursor.com/docs)
- [Claude Code Skills](https://code.claude.com/docs/en/skills)

---

## License

Example logic is adapted from [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples); follow the upstream license. CesiumJS is [Apache-2.0](https://github.com/CesiumGS/cesium).

---
---

# Cesium Skills — Agent Skill（中文）

[English](#cesium-skills--agent-skill) · [中文](#cesium-skills--agent-skill中文)

基于 **最新 CesiumJS 1.142** 的原生 Cesium 示例 Skill。

适用于 Cursor、Codex、Claude 等支持 Agent Skills 的工具：生成 Viewer、影像、地形、3D Tiles、材质与特效等原生 `Cesium.*` 代码。

**站点：** [https://opencesium.github.io/Cesium-Skills/](https://opencesium.github.io/Cesium-Skills/) — 一站式获取 & 安装社区版 Cesium Skills。

上游示例：[Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples) · 官方文档：[CesiumJS RefDoc](https://cesium.com/learn/cesiumjs/ref-doc/)

---

## 目录结构

```text
Cesium-Skills/
├── SKILL.md              # Skill 入口（必填）
├── README.md
├── catalog.md            # 功能路由
├── patterns.md           # 常用写法
├── migration.md          # API 迁移对照
├── webgl2.md             # WebGL2 着色器说明
├── templates.md          # 页面骨架
├── examples.md
├── scripts/              # 可复用 JS（Viewer、水波纹、动态墙等）
└── examples/             # 约 185 个演示脚本
```

---

## 集成

将本仓库复制到对应路径，目录名用 `cesium-skills`，确保存在 `.../cesium-skills/SKILL.md`（不要多套一层目录）。

| 工具 | 项目级 | 个人级 |
|------|--------|--------|
| **Cursor** | `.cursor/skills/cesium-skills/` | `~/.cursor/skills/cesium-skills/` |
| **Codex** | `.agents/skills/cesium-skills/` | `~/.agents/skills/` 或 `~/.codex/skills/` |
| **Claude** | `.claude/skills/cesium-skills/` | `~/.claude/skills/cesium-skills/` |

```bash
# 示例：Cursor 项目级
# Windows:  Copy-Item -Recurse .\Cesium-Skills your-project\.cursor\skills\cesium-skills
# macOS/Linux:  mkdir -p your-project/.cursor/skills && cp -R Cesium-Skills your-project/.cursor/skills/cesium-skills
```

复制后重启工具或新开对话。用法示例：

- Cursor / Claude：直接说「用 cesium-skills」或 `/skills`
- Codex：隐式提 Cesium 需求，或显式 `$cesium-skills` / `/skills`

---

## 相关链接

- **仓库：** [https://github.com/OpenCesium/Cesium-Skills](https://github.com/OpenCesium/Cesium-Skills)
- **站点：** [https://opencesium.github.io/Cesium-Skills/](https://opencesium.github.io/Cesium-Skills/)
- [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples)
- [CesiumJS 文档](https://cesium.com/learn/cesiumjs/ref-doc/)
- [Cursor Skills](https://cursor.com/docs)
- [Claude Code Skills](https://code.claude.com/docs/en/skills)

---

## License

示例逻辑源自 [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples)，请遵循上游许可。CesiumJS 遵循 [Apache-2.0](https://github.com/CesiumGS/cesium)。
