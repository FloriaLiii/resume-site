export type ResumeBullet = {
  text: string
  subBullets?: string[]
}

export type ResumeProject = {
  name: string
  tags: string[]
  tech: string[]
  bullets: ResumeBullet[]
}

export type ResumeEducation = {
  school: string
  major: string
  time: string
  location: string
  gpa?: string
  courses?: string[]
}

export const resumeData = {
  profile: {
    name: '黎康珏',
    headline: 'web前端',
    ageLabel: '23届 应届生',
    location: '重庆',
    phone: '18923757089',
    email: 'Florialii802@163.com',
  },
  education: [
    {
      school: '西南大学（211）',
      major: '计算机科学与技术 本科',
      time: '2019.09 - 2023.06',
      location: '重庆',
      gpa: 'GPA 3.2',
      courses: ['计算机网络', '数据结构', '操作系统'],
    },
  ] satisfies ResumeEducation[],
  skills: [
    '熟练使用HTML、CSS，能够独立完成页面布局、基础交互功能。',
    '熟悉JavaScript基础语法，理解原型链、闭包、事件循环机制；熟悉ES6新特性，了解promise、class、箭头函数等。',
    '熟悉Vue技术栈（Vue3、Vue Router、Vuex），对Vue生命周期、组件通信有一定理解。',
    '熟悉axios进行前后端交互，了解跨域解决策略。',
    '了解计算机相关基础知识，如TCP/IP。',
    '理解Git协作开发、分支管理、版本管理。',
  ],
  projects: [
    {
      name: '音乐播放器移动端',
      tags: ['web前端'],
      tech: ['Vue3', 'Vuex', 'VueRouter', 'axios', 'Vant'],
      bullets: [
        {
          text: '采用Vue框架构建此项目，完成关键页面开发与交互。',
        },
        {
          text: 'axios二次封装，实现接口统一管理与错误处理。',
        },
        {
          text: '数据持久化：通过localStorage缓存用户token，保障登录状态可持续。',
        },
        {
          text: '实现页面跳转与图片/资源展示支持，避免不必要的前端渲染开销。',
        },
        {
          text: '搜索页面：模糊搜索优化，搜索输入防抖以降低无效请求。',
        },
        {
          text: '使用git进行版本控制，并通过commitizen规范提交，便于团队协作与回溯。',
        },
      ],
    },
    {
      name: '电影系统',
      tags: ['web前端'],
      tech: ['Vue3', 'Vite', 'VueRouter', 'Vuex', 'axios', 'Ant-Design-Vue'],
      bullets: [
        {
          text: '采用Vue框架构建此项目，完成首页、登录页、电影详情页、影评发表页与搜索页开发。',
        },
        {
          text: '使用路由模块切换实现页面内容与布局的响应式变化，提升浏览交互体验。',
        },
        {
          text: '组件可复用：对通用逻辑进行抽象与复用，提高代码复用率。',
        },
      ],
    },
  ] satisfies ResumeProject[],
  links: [
    {
      label: 'CSDN',
      href: 'https://blog.csdn.net/Florialiiiii',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/FloriaLiii',
    },
  ],
  languages: ['英语（CET-6）', '英语（CET-4）'],
  awards: {
    date: '2021年10月',
    items: [
      '西南大学计算机学院荣获算法设计大赛相关奖项（第一名/名次以你最终简历为准）',
      '极多数学奖学金',
      '三好学生 / 优秀学生干部 / 西南大学体育活动优秀 / 本科生军训工作优秀学员',
    ],
  },
} as const

