import { createApp } from "vue"
import "./style.css"
import App from "./App.vue"
import "virtual:svg-icons-register"
import "virtual:uno.css"
import { createPinia } from "pinia"
import router from "@/router"
import piniaPluginPersistedstate from "pinia-plugin-persistedstate"

const pinia = createPinia().use(piniaPluginPersistedstate)
createApp(App).use(pinia).use(router).mount("#app")
