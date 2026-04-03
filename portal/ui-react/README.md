# apiman portal ui-react

该项目用于在 `portal/ui-react` 中重构现有 `portal/ui`（Angular）前端，技术栈参考 PatternFly React Seed：

- React 18 + TypeScript
- PatternFly React 组件库
- React Router 路由骨架
- Webpack 5 开发/生产构建
- Jest + Testing Library 单元测试

## 当前已完成的重构基线

- 建立了与旧版 `app-routing.module.ts` 对应的核心路由占位：`home`、`marketplace`、`api-details`、`api-signup`、`account`、`applications`、`notifications`。
- 抽取 `config.service` 与 `PortalConfig` 类型，支持 `local-config.json5` -> `config.json5` 的回退加载逻辑。
- 增加 `ApimanClient` 服务骨架，预留 API Catalog 拉取能力。

## 开发命令

```bash
npm install
npm run start
```

## 质量检查

```bash
npm run lint
npm run test
```

## 生产构建

```bash
npm run build
```

## 迁移建议（分阶段）

1. 先迁移全局壳层（Layout、路由、配置加载、认证状态）。
2. 再按业务模块迁移（Marketplace、API Details、Applications）。
3. 最后迁移高级能力（Swagger、Approval、通知中心）并补齐端到端测试。
