# Setup Expo + NativeWind (Tailwind CSS para React Native)

Este guia documenta, de forma profissional e reproduzível, o processo completo para configurar um projeto **Expo** com **NativeWind (Tailwind CSS)**, pronto para desenvolvimento e build Android.

> Compatível com Expo (managed / prebuild) + Expo Router

---

## 1. Criar o projeto Expo

Crie o projeto utilizando o template oficial:

```bash
npx create-expo-app@latest --template
```

Entre na pasta do projeto:

```bash
cd nome-do-projeto
```

---

## 2. Instalar NativeWind + dependências

> Referência oficial: [https://www.nativewind.dev/docs/getting-started/installation](https://www.nativewind.dev/docs/getting-started/installation)

Instale as dependências principais:

```bash
npx expo install nativewind react-native-reanimated@~3.17.4 react-native-safe-area-context@5.4.0
```

Instale as dependências de desenvolvimento (Tailwind + Prettier):

```bash
npx expo install --dev tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11
```

---

## 3. Configurar Tailwind CSS

### 3.1 Inicializar configuração

```bash
npx tailwindcss init
```

Isso criará o arquivo `tailwind.config.js`.

---

### 3.2 Configurar caminhos dos arquivos

Edite o arquivo `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Inclua todos os arquivos que utilizam classes do NativeWind
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

>  Ajuste os caminhos conforme a arquitetura do seu projeto.

---

## 4. Criar arquivo global de estilos

Crie a pasta:

```
src/styles
```

Dentro dela, crie o arquivo `global.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 5. Configurar Babel

Edite (ou crie) o arquivo `babel.config.js` na raiz do projeto:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

---

## 6. Configurar Metro Bundler

Crie o arquivo `metro.config.js` na raiz do projeto (se ainda não existir):

```js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {
  input: "./src/styles/global.css", // ajuste conforme a estrutura do projeto
});
```

---

## 7. Importar o CSS no layout raiz

Exemplo usando **Expo Router** (`app/_layout.tsx` ou similar):

```tsx
import "../styles/global.css";
import { Slot } from "expo-router";

export default function RootLayout() {
  return <Slot />;
}
```

>  O caminho do CSS deve ser relativo ao arquivo de layout.

---

## 🧪 8. Tipagem do NativeWind (TypeScript)

Crie o arquivo na raiz do projeto:

```
nativewind-env.d.ts
```

Conteúdo:

```ts
/// <reference types="nativewind/types" />
```

Isso garante autocomplete e tipagem correta das classes.

---

## 🔨 9. Build e execução no Android

### 9.1 Gerar projeto nativo

```bash
npx expo prebuild -p android
```

---

### 9.2 Rodar no emulador / dispositivo

```bash
npx expo run:android
```

> Nesta etapa o app **já será compilado e executado** automaticamente.

---

### 9.3 Rodar novamente (caso necessário)

Se precisar rodar manualmente depois:

```bash
npm run android
```

---

## Pronto!

Seu projeto Expo agora está configurado com:

* NativeWind (Tailwind no React Native)
* Babel preparado
* Metro configurado
* Tipagem ativa
* Build Android funcional

A partir daqui, você pode usar classes normalmente:

```tsx
<Text className="text-xl font-bold text-blue-500">Hello NativeWind</Text>
```

---
