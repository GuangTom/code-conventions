# code-conventions

[English](#english) | [中文](#中文)

All coding conventions in one place — copy the configs, keep every project consistent.
所有项目的编码规范都在这里——抄走配置，风格统一。

## English

**What's this?**

Shared config templates for all our projects. Copy what you need, no setup required.

**What's inside**

```text
.
├── frontend/
│   ├── react-ts/ # currently empty
│   └── vue3-ts/ # .prettierrc.yaml、eslint.config.js
├── electron/ # currently empty
├── node/ # currently empty
└── python/ # currently empty
```

**Usage**

Copy the files into your project root. That's it.

> Shared npm packages (`@scope/eslint-config`, `@scope/prettier-config`) are on the roadmap.

## 中文

**这是什么？**

团队所有项目共用的配置模板。需要哪个抄哪个，零成本接入。

**目录结构**

```text
.
├── frontend/
│   ├── react-ts/ # 当前为空
│   └── vue3-ts/ # .prettierrc.yaml、eslint.config.js
├── electron/ # 当前为空
├── node/ # 当前为空
└── python/ # 当前为空
```

**怎么用**

把需要的文件复制到你的项目根目录，完事。

> 后续计划发布 npm 包（`@scope/eslint-config` 等），届时接入只需一行依赖。
