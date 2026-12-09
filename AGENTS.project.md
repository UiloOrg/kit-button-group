# @uilo/kit-button-group — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- 只做紧贴分段按钮组：无间距、共享边框与圆角；有间距的工具条用 `UToolbar`，通用布局用 `UStack`。
- 尺寸与层级通过 `provide/inject` 下发给 `UButton`，子按钮显式 props 优先。
