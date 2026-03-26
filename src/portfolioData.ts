export type TechNote = {
  title: string
  summary: string
  date: string
  tags: string[]
  href?: string
}

export const notesData: TechNote[] = [
  {
    title: 'Vue 路由权限与登录态设计',
    summary: '如何用路由守卫、token 管理与状态持久化，构建可维护的鉴权体系。',
    date: '2026-03',
    tags: ['Vue3', 'Router', '鉴权'],
  },
  {
    title: '前端性能优化：从请求到渲染',
    summary: '接口防抖、列表虚拟化思路、图片策略与工程化落地。',
    date: '2026-02',
    tags: ['性能', '工程化', 'Web'],
  },
  {
    title: 'HTTP 缓存与跨域实战',
    summary: '理解缓存策略与 CORS 方案，提升稳定性与吞吐。',
    date: '2026-01',
    tags: ['HTTP', 'CORS', 'Axios'],
  },
]

