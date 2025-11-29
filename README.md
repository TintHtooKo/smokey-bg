# Smokey BG

Interactive, smokey / liquid-like background effect built with **React + TypeScript + Vite**, styled with **Tailwind CSS** and wired using **shadcn/ui** and the `@react-bits/LiquidEther-TS-CSS` component.

This repo is mainly a playground for a full-screen “smoke” background that you can drop into any React project.

---

## Tech Stack

- ⚛️ React (TypeScript, Vite)
- 🎨 Tailwind CSS
- 🧱 shadcn/ui
- 🌫️ `@react-bits/LiquidEther-TS-CSS` (Liquid Ether smoke effect)
- 🧩 Module alias: `@/*` → `./src/*`

---

## Getting Started

### Clone & Install

```bash
git clone https://github.com/TintHtooKo/smokey-bg.git
cd smokey-bg

# using npm
npm install
```

# Or Custom Project Setup
### 1 - Create React + TS with vite

```
npm create vite@latest your-project-name
```

### 2- Install tailwind css(vite) and shadcn
```
npm install tailwindcss @tailwindcss/vite
```
And then import in src/index.css
```
@import "tailwindcss";
```
Edit tsconfig.json file
```
{
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.node.json"
    }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Edit tsconfig.app.json file
```
{
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
    // ...
  }
}
```

#### Update vite.config.ts
before that intall this 
```
npm install -D @types/node
```
And add the following code in vite.config.ts
```
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
```

And then install shadcn
```
npx shadcn@latest init
```

### 3 - Final
Go to this like https://reactbits.dev/backgrounds/liquid-ether
and then install
```
npx shadcn@latest add @react-bits/LiquidEther-TS-CSS
```

#### REFERENCE 
The Liquid Ether background effect is based on the Liquid Ether background from React Bits (https://reactbits.dev/).
.