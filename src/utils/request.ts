import axios from "axios"
import type {
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios"
import { Message } from "@arco-design/web-vue"

const service = axios.create({
  baseURL: import.meta.env.BASE_URL,
  timeout: 80 * 1000,
})

const errorMessage = "服务器忙,请稍后再试"

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (!config.headers["Content-Type"])
      config.headers["Content-Type"] = "application/json;utf-8"

    const token = localStorage.getItem("token")

    config.headers["Authorization"] = token

    return config
  },
  (error: AxiosError) => {
    console.error("[Axios请求拦截器错误]", error.message)
    return Promise.reject(error)
  },
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<any, any>) => {
    const {
      status,
      data: Data,
      config,
    }: { status: number; data: any; config: any } = response
    if (config && config.responseType && config.responseType == "blob") {
      return Data
    }
    if (status === 200) {
      const { code, data, msg } = Data
      if (code === 200) {
        return data || {}
      }
      if (code === 401) {
        setTimeout(() => (window.location.href = "/"), 1000)
      }
      Message.error(msg || errorMessage)
    }
    if (status === 401) {
      Message.error("登陆失效，请重新登陆")
      setTimeout(() => (window.location.href = "/"), 1000)
    }
    return Promise.reject()
  },
  async (error) => {
    Message.error(error?.response?.data?.msg || errorMessage)
    return Promise.reject(error)
  },
)

export default service
