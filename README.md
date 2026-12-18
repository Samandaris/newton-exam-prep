# NEWTON

## Аналитика

Vercel Web Analytics собирает посещения страниц в production. Пути попыток объединяются в `/quiz` и `/results`, а идентификаторы попыток и параметры URL удаляются. В разделе Analytics можно посмотреть уникальных посетителей этих страниц. Повторное открытие результата увеличивает число просмотров.

Событие `Test completed` поддерживается для тарифов Vercel с Custom Events. После перехода на такой тариф установите `VITE_VERCEL_CUSTOM_EVENTS_ENABLED=true` перед сборкой. Событие содержит только предмет и режим теста и отправляется после сохранения результата.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
