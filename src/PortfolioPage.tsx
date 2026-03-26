import { useMemo, useState } from 'react'
import { resumeData } from './resumeData'
import { notesData, type TechNote } from './portfolioData'

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-white/80">
      {children}
    </span>
  )
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <div className="text-sm font-semibold tracking-wide text-indigo-200">{subtitle ?? ''}</div>
      <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
    </div>
  )
}

function ProjectCard({
  name,
  tags,
  tech,
  bullets,
}: {
  name: string
  tags: string[]
  tech: string[]
  bullets: { text: string }[]
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/7">
      <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-500/25 via-fuchsia-500/15 to-cyan-400/10 blur-2xl opacity-0 transition group-hover:opacity-100" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-[12rem]">
            <div className="text-base font-semibold text-white">{name}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        <ul className="mt-4 space-y-2 text-sm text-white/80">
          {bullets.slice(0, 3).map((b, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300/90" />
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function NoteCard({ note }: { note: TechNote }) {
  return (
    <a
      href={note.href ?? '#'}
      onClick={(e) => {
        if (!note.href) e.preventDefault()
      }}
      className="group block rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/7"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-indigo-200">{note.date}</div>
          <div className="mt-2 text-base font-semibold text-white group-hover:text-indigo-200 transition">
            {note.title}
          </div>
        </div>
      </div>
      <div className="mt-3 text-sm text-white/80">{note.summary}</div>
      <div className="mt-4 flex flex-wrap gap-2">
        {note.tags.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>
    </a>
  )
}

export default function PortfolioPage() {
  const [avatarVersion] = useState(() => Date.now())
  const [year] = useState(() => new Date().getFullYear())
  const avatarSrc = useMemo(() => `/avatar.png?v=${avatarVersion}`, [avatarVersion])

  const email = resumeData.profile.email
  const phone = resumeData.profile.phone

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      alert('已复制到剪贴板')
    } catch {
      alert('复制失败，请手动复制')
    }
  }

  return (
    <div className="no-print relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950 to-cyan-950">
      {/* Decorative grid */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-25 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.35)_1px,transparent_0)] bg-[size:28px_28px]" />

      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/50 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-sm" />
            <div>
              <div className="text-sm font-semibold text-white">{resumeData.profile.name}</div>
              <div className="text-[11px] text-white/60">{resumeData.profile.headline}</div>
            </div>
          </div>
          <div className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-indigo-200 lg:inline-flex">
            PORTFOLIO MODE
          </div>

          <nav className="flex items-center gap-6 text-sm text-white/70">
            <a href="#home" className="hover:text-white transition">
              首页
            </a>
            <a href="#projects" className="hover:text-white transition">
              项目作品
            </a>
            <a href="#notes" className="hover:text-white transition">
              技术笔记
            </a>
            <a href="#about" className="hover:text-white transition">
              关于我
            </a>
            <a href="#contact" className="hover:text-white transition">
              联系方式
            </a>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-10">
        {/* Hero */}
        <section id="home" className="scroll-mt-24">
          <div className="grid gap-8 md:grid-cols-[1fr_280px] md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-indigo-200">
                前端工程师 · Vue / React
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                {resumeData.profile.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                {resumeData.profile.ageLabel}，专注于 Web 前端工程化与业务交互落地。重视性能、可维护性与体验一致性。
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  导出简历 PDF
                </button>
                <a
                  href="#projects"
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10"
                >
                  查看项目
                </a>
                <button
                  type="button"
                  onClick={() => copyText(email)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10"
                >
                  复制邮箱
                </button>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs text-white/60">意向</div>
                  <div className="mt-1 text-sm font-semibold text-white">{resumeData.profile.headline}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs text-white/60">地点</div>
                  <div className="mt-1 text-sm font-semibold text-white">{resumeData.profile.location}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs text-white/60">电话</div>
                  <div className="mt-1 text-sm font-semibold text-white">{phone}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs text-white/60">教育</div>
                  <div className="mt-1 text-sm font-semibold text-white">本科</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/15 to-cyan-400/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-2 shadow-sm backdrop-blur">
                <img
                  src={avatarSrc}
                  alt={resumeData.profile.name}
                  className="h-[230px] w-full rounded-[1.75rem] object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 mt-16">
          <SectionHeading title="代表性项目" subtitle="PROJECTS" />
          <div className="grid gap-5 md:grid-cols-2">
            {resumeData.projects.map((p) => (
              <ProjectCard
                key={p.name}
                name={p.name}
                tags={p.tags}
                tech={p.tech}
                bullets={p.bullets}
              />
            ))}
          </div>
        </section>

        {/* Notes */}
        <section id="notes" className="scroll-mt-24 mt-16">
          <SectionHeading title="技术笔记" subtitle="NOTES" />
          <div className="grid gap-5 md:grid-cols-3">
            {notesData.map((n) => (
              <NoteCard key={n.title} note={n} />
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 mt-16">
          <SectionHeading title="关于我" subtitle="ABOUT" />
          <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-indigo-200">{resumeData.education[0].school}</div>
                  <div className="mt-1 text-base font-semibold text-white">{resumeData.education[0].major}</div>
                  <div className="mt-2 text-sm text-white/80">
                    <span className="text-white/60">时间：</span>
                    {resumeData.education[0].time} ·{' '}
                    <span className="text-white/60">GPA：</span>
                    {resumeData.education[0].gpa}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-white/60">地点</div>
                  <div className="mt-1 text-sm font-semibold text-white">{resumeData.education[0].location}</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-semibold text-white">核心技能</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {resumeData.skills.map((s) => (
                    <span key={s} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-semibold text-white">荣誉 / 奖项</div>
                <ul className="mt-3 space-y-2 text-sm text-white/80">
                  {resumeData.awards.items.map((a) => (
                    <li key={a} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300/80" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
              <div className="text-sm font-semibold text-white">快速链接</div>
              <div className="mt-3 space-y-3 text-sm">
                {resumeData.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white/80 transition hover:border-white/20 hover:bg-white/10"
                  >
                    <span className="font-semibold text-white/90">{l.label}</span>
                    <span className="text-xs text-white/60">打开</span>
                  </a>
                ))}
              </div>

              <div className="mt-6">
                <div className="text-sm font-semibold text-white">联系方式</div>
                <div className="mt-3 space-y-2 text-sm text-white/80">
                  <div>
                    邮箱：{' '}
                    <button
                      type="button"
                      onClick={() => copyText(email)}
                      className="underline underline-offset-4 decoration-white/30 hover:decoration-white/60"
                    >
                      {email}
                    </button>
                  </div>
                  <div>
                    电话：{' '}
                    <button
                      type="button"
                      onClick={() => copyText(phone)}
                      className="underline underline-offset-4 decoration-white/30 hover:decoration-white/60"
                    >
                      {phone}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 mt-16">
          <SectionHeading title="联系方式" subtitle="CONTACT" />
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold text-indigo-200">欢迎联系</div>
                <div className="mt-1 text-xl font-semibold text-white">{resumeData.profile.name} · {resumeData.profile.headline}</div>
                <div className="mt-2 text-sm text-white/80">
                  如果你正在招聘前端工程师，我可以尽快开始面试流程。
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${email}`}
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  发邮件
                </a>
                <a
                  href={`tel:${phone}`}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10"
                >
                  打电话
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10"
                >
                  导出 PDF
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-14 text-center text-xs text-white/50">
          © {year} {resumeData.profile.name} · 简历 + 作品集（支持 PDF 导出）
        </footer>
      </main>
    </div>
  )
}

