import { resolve } from "path"
import type { PluginOption } from "vite"

import vue from "@vitejs/plugin-vue"
import AutoImport from "unplugin-auto-import/vite"
import Components from "unplugin-vue-components/vite"
import {
  VueUseComponentsResolver,
  ArcoResolver,
} from "unplugin-vue-components/resolvers"
import { createSvgIconsPlugin } from "vite-plugin-svg-icons"
import UnoCSS from "unocss/vite"
import Pages from "vite-plugin-pages"
import Layouts from "vite-plugin-vue-layouts"

const getPlugins: () => PluginOption[] = () => [
  vue(),
  AutoImport({
    imports: ["vue", "pinia", "vue-router", "@vueuse/core"],
    dts: resolve(__dirname, "./../types/auto-imports.d.ts"),
  }),
  Components({
    dts: resolve(__dirname, "./../types/components.d.ts"),
    resolvers: [
      VueUseComponentsResolver(),
      ArcoResolver({
        sideEffect: true,
      }),
    ],
  }),
  createSvgIconsPlugin({
    // 指定需要缓存的图标文件夹
    iconDirs: [resolve(process.cwd(), "src/assets/svg")],
    // 指定symbolId格式
    symbolId: "icon-[dir]-[name]",
  }),
  UnoCSS(),
  Pages({
    dirs: "src/views",
    extensions: ["vue"],
    exclude: ["**/components/*.vue", "**/components/*/*.vue"],
  }),
  Layouts({
    layoutsDirs: "src/layouts",
    pagesDirs: null,
    defaultLayout: "index",
  }),
]

export default getPlugins
