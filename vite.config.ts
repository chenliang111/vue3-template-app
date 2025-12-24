import { defineConfig, loadEnv } from "vite"
import { resolve } from "path"
import plugins from "./presets/plugins"

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, resolve(process.cwd(), "env"))

  const {
    VITE_APP_PORT = 5173,
    VITE_APP_BASE_API = "/api",
    VITE_APP_PROXY_TARGET = "http://127.0.0.1:8000",
  } = env

  // 重写路径匹配正则
  const reg = new RegExp(`\\/${VITE_APP_BASE_API}`)

  return {
    plugins: plugins(),
    resolve: {
      alias: [{ find: "@", replacement: resolve(process.cwd(), "src") }],
    },
    envDir: "env",
    server: {
      port: Number(VITE_APP_PORT),
      proxy: {
        [VITE_APP_BASE_API]: {
          target: VITE_APP_PROXY_TARGET, // 接口地址
          rewrite: (path) => path.replace(reg, ""),
          changeOrigin: true,
        },
      },
    },
  }
})
