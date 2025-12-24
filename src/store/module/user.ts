import { defineStore } from "pinia"

export default defineStore("user", {
  state: () => ({
    userName: "", // 用户名
  }),
  getters: {},
  actions: {
    setUserName(userName: string) {
      this.userName = userName
    },
  },
  persist: true,
})
