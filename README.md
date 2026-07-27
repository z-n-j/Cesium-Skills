# Cesium Modern — Agent Skill

基于 **最新 CesiumJS 1.142** 开发的原生 Cesium 示例 Skill（仅 `.md` / `.js`，不含 HTML）。

适用于 Cursor、Codex、Claude 等支持 Agent Skills 的工具：帮助生成 Viewer、影像、地形、3D Tiles、材质与特效等原生 `Cesium.*` 代码。

上游示例来源：[Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples)  
官方文档：[CesiumJS Ref Doc](https://cesium.com/learn/cesiumjs/ref-doc/)

---

## 目录结构

```text
cesium-modern/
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

## 在 Cursor 中集成

### 项目级（推荐，可随仓库共享）

将整个 `cesium-modern` 目录复制到：

```text
你的项目/.cursor/skills/cesium-modern/
```

```bash
# Windows PowerShell
Copy-Item -Recurse .\cesium-modern your-project\.cursor\skills\

# macOS / Linux
mkdir -p your-project/.cursor/skills
cp -R cesium-modern your-project/.cursor/skills/
```

### 个人级（本机所有项目可用）

```text
~/.cursor/skills/cesium-modern/
```

Windows 一般为：`C:\Users\<你的用户名>\.cursor\skills\cesium-modern\`

### 使用

重启 Cursor 或新开 Agent 对话，直接说：

```text
用 cesium-modern skill
按 Cesium 写一个水波纹 / 地形 / 3D Tiles 示例
```

确保路径为 `.../cesium-modern/SKILL.md`，不要多套一层目录。

---

## 在 Codex 中集成

### 项目级

```text
你的项目/.agents/skills/cesium-modern/
```

```bash
# Windows PowerShell
New-Item -ItemType Directory -Force -Path your-project\.agents\skills | Out-Null
Copy-Item -Recurse .\cesium-modern your-project\.agents\skills\

# macOS / Linux
mkdir -p your-project/.agents/skills
cp -R cesium-modern your-project/.agents/skills/
```

### 个人级

任选其一：

```text
~/.agents/skills/cesium-modern/
~/.codex/skills/cesium-modern/
```

### 使用

- 隐式：直接提 Cesium 相关需求  
- 显式：`$cesium-modern` 或通过 `/skills` 选择  

若未生效，重启 Codex 后再试。

---

## 在 Claude 中集成

适用于 **Claude Code** / **Claude Desktop**（Skills 目录相通）。

### 项目级

```text
你的项目/.claude/skills/cesium-modern/
```

```bash
# Windows PowerShell
Copy-Item -Recurse .\cesium-modern your-project\.claude\skills\

# macOS / Linux
mkdir -p your-project/.claude/skills
cp -R cesium-modern your-project/.claude/skills/
```

### 个人级

```text
~/.claude/skills/cesium-modern/
```

Windows 一般为：`C:\Users\<你的用户名>\.claude\skills\cesium-modern\`

### 使用

1. 复制后重启 Claude Code / Desktop  
2. 对话中说明「用 cesium-modern」或输入 `/` 查看 Skills  
3. 可用 `/skills` 确认是否已加载  

目录名需与 `SKILL.md` 里的 `name: cesium-modern` 一致，且 `SKILL.md` 位于该目录根下。

---

## 使用提示

1. 非平凡功能：先读 `examples/` 里同名 `.js`，再改坐标 / 服务地址  
2. 需要可运行页面时，用 `templates.md` 拼 HTML（Skill 包本身不提供 HTML 文件）  
3. 替换天地图 `tk=`、Ion Token 等为自己的密钥  
4. 只使用原生 `Cesium.*`，不要引入 mars3d / SuperMap 等封装  

---

## 相关链接

- [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples)  
- [CesiumJS 文档](https://cesium.com/learn/cesiumjs/ref-doc/)  
- [Cursor Skills](https://cursor.com/docs)  
- [Claude Code Skills](https://code.claude.com/docs/en/skills)  

---

## License

示例逻辑源自 [Cesium-Examples](https://github.com/jiawanlong/Cesium-Examples)，请遵循上游许可。CesiumJS 遵循 [Apache-2.0](https://github.com/CesiumGS/cesium)。
