import { useState } from 'react'
import { resumeData, type ResumeBullet, type ResumeProject } from './resumeData'

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-lg border border-cyan-500/25 bg-gradient-to-r from-cyan-500/15 via-indigo-500/10 to-fuchsia-500/10 px-3 py-1 text-sm font-semibold text-slate-100 print:text-slate-900">
        {title}
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-slate-800 via-slate-800 to-transparent" />
    </div>
  )
}

function BulletList({ items }: { items: ResumeBullet[] }) {
  return (
    <ul className="mt-3 list-disc pl-5 text-sm leading-relaxed text-slate-200 print:text-slate-700">
      {items.map((item, idx) => (
        <li key={idx}>
          {item.text}
          {item.subBullets && item.subBullets.length > 0 ? (
            <ul className="mt-2 list-[circle] pl-5">
              {item.subBullets.map((s, sIdx) => (
                <li key={sIdx} className="text-sm leading-relaxed text-slate-200 print:text-slate-700">
                  {s}
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/40 px-2 py-0.5 text-[11px] font-medium text-slate-200 shadow-sm">
      {children}
    </span>
  )
}

function ProjectCard({ project }: { project: ResumeProject }) {
  return (
    <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/45 p-4 shadow-[0_0_0_1px_rgba(56,189,248,0.10),0_18px_60px_rgba(124,58,237,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-700 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.25),0_24px_80px_rgba(124,58,237,0.35)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-base font-semibold text-slate-100">{project.name}</div>
          <div className="mt-2 flex flex-wrap gap-2">{project.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        </div>
      </div>

      <div className="mt-3 text-sm text-slate-200">
        <div className="font-medium text-slate-100">技术栈</div>
        <div className="mt-1 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>

      <BulletList items={project.bullets} />
    </div>
  )
}

export default function ResumePage() {
  const initials = resumeData.profile.name.slice(0, 1)
  const email = resumeData.profile.email
  const phone = resumeData.profile.phone
  const [avatarOk, setAvatarOk] = useState(true)
  // Cache-bust avatar on each page load, avoiding "change but not updating" issues.
  const [avatarVersion] = useState(() => Date.now())
  const avatarSrc = `/avatar.png?v=${avatarVersion}`
  const [loadedAt] = useState(() => new Date().toLocaleTimeString())

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      alert('已复制到剪贴板')
    } catch {
      alert('复制失败，请手动复制')
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950 to-cyan-950 py-10 print:py-0">
      {/* Decorative background blobs */}
      <div aria-hidden className="no-print absolute -top-28 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/35 via-fuchsia-500/25 to-cyan-400/25 blur-3xl resume-blob-1" />
      <div
        aria-hidden
        className="no-print absolute -top-44 left-[-6rem] h-[22rem] w-[22rem] rounded-full bg-gradient-to-br from-cyan-400/25 via-indigo-500/20 to-fuchsia-500/20 blur-3xl resume-blob-2"
      />
      <div
        aria-hidden
        className="no-print absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.35)_1px,transparent_0)] bg-[size:28px_28px] opacity-25"
      />

      <main className="mx-auto w-full max-w-4xl px-4 print:max-w-none print:px-0">
        {/* Top controls */}
        <nav className="no-print sticky top-4 z-30 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/55 px-4 py-3 shadow-sm backdrop-blur">
            <div className="text-sm font-semibold text-slate-100">
              {resumeData.profile.name} <span className="text-slate-400">· {resumeData.profile.headline}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copyText(phone)}
                className="rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-sm font-medium text-slate-200 shadow-sm transition hover:border-slate-700 hover:bg-slate-900/70"
              >
                复制电话
              </button>
              <button
                type="button"
                onClick={() => copyText(email)}
                className="rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-sm font-medium text-slate-200 shadow-sm transition hover:border-slate-700 hover:bg-slate-900/70"
              >
                复制邮箱
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
              >
                打印 / 导出 PDF
              </button>
            </div>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            当前端口：{typeof window !== 'undefined' ? window.location.host : ''} · 已加载：{loadedAt}
          </div>
        </nav>

        <article className="resume-card rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-sm backdrop-blur text-slate-100 print:rounded-none print:border-slate-200 print:bg-white print:p-6 print:shadow-none print:text-slate-900 print:w-[210mm] print:min-h-[297mm]">
          <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-xl font-bold text-white shadow-sm">
                {/* Avatar image */}
                {avatarOk ? (
                  <img
                    src={avatarSrc}
                    alt={resumeData.profile.name}
                    className="h-full w-full object-cover"
                    loading="eager"
                    onError={() => setAvatarOk(false)}
                  />
                ) : (
                  <span className="relative z-10">{initials}</span>
                )}
                {/* Subtle shimmer overlay */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)] opacity-25 animate-[shimmer_2.8s_ease-in-out_infinite]"
                />
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight">
                  {resumeData.profile.name}
                </div>
                <div className="mt-1 text-sm text-slate-300">{resumeData.profile.ageLabel}</div>
                <div className="mt-1 text-sm text-slate-300">{resumeData.profile.headline}</div>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-sm text-slate-300 print:text-slate-700">
                电话：{' '}
                <a className="underline underline-offset-2 decoration-slate-400 hover:decoration-slate-200 print:decoration-slate-400 print:hover:decoration-slate-600" href={`tel:${resumeData.profile.phone}`}>
                  {resumeData.profile.phone}
                </a>
              </div>
              <div className="mt-1 text-sm text-slate-300 print:text-slate-700">
                邮箱：{' '}
                <a className="underline underline-offset-2 decoration-slate-400 hover:decoration-slate-200 print:decoration-slate-400 print:hover:decoration-slate-600" href={`mailto:${resumeData.profile.email}`}>
                  {resumeData.profile.email}
                </a>
              </div>
              <div className="mt-1 text-sm text-slate-300 print:text-slate-700">意向：{resumeData.profile.headline}</div>
              <div className="mt-1 text-sm text-slate-300 print:text-slate-700">地点：{resumeData.profile.location}</div>
            </div>
          </header>

          <div className="mt-6 h-px bg-gradient-to-r from-slate-800 via-slate-800 to-transparent print:from-slate-200 print:via-slate-200" />

          <section id="education" className="mt-6">
            <SectionTitle title="教育经历" />
            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="text-base font-semibold text-slate-100 print:text-slate-900">{resumeData.education[0].school}</div>
                <div className="mt-1 text-sm text-slate-300 print:text-slate-700">{resumeData.education[0].major}</div>
                <div className="mt-2 text-sm text-slate-300 print:text-slate-700">
                  主要课程：{resumeData.education[0].courses?.join('、')}
                </div>
              </div>
              <div className="text-sm text-slate-300 md:text-right print:text-slate-700">
                <div>{resumeData.education[0].time}</div>
                <div className="mt-2">{resumeData.education[0].gpa}</div>
                <div className="mt-2">{resumeData.education[0].location}</div>
              </div>
            </div>
          </section>

          <section id="skills" className="mt-8">
            <SectionTitle title="专业技能" />
            <ol className="mt-4 list-decimal pl-6 text-sm leading-relaxed text-slate-300 print:text-slate-700">
              {resumeData.skills.map((s, idx) => (
                <li key={idx} className="mt-2 first:mt-0">
                  {s}
                </li>
              ))}
            </ol>
          </section>

          <section id="projects" className="mt-8">
            <SectionTitle title="项目经历" />
            {resumeData.projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </section>

          <section id="other" className="mt-8">
            <SectionTitle title="其他" />
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr]">
              <div>
                <div className="text-sm font-medium text-slate-100 print:text-slate-900">链接</div>
                <div className="mt-2 space-y-1 text-sm text-slate-300 print:text-slate-700">
                  {resumeData.links.map((l) => (
                    <div key={l.href}>
                      {l.label}：{' '}
                      <a className="underline underline-offset-2 decoration-slate-400 hover:decoration-slate-200 print:decoration-slate-500 print:hover:decoration-slate-700" href={l.href} target="_blank" rel="noreferrer">
                        {l.href}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-slate-100 print:text-slate-900">语言能力</div>
                <div className="mt-2 space-y-1 text-sm text-slate-300 print:text-slate-700">
                  {resumeData.languages.map((lang) => (
                    <div key={lang}>{lang}</div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="text-sm font-medium text-slate-100 print:text-slate-900">荣誉 / 奖项</div>
                  <div className="text-sm text-slate-300 print:text-slate-700">{resumeData.awards.date}</div>
                </div>
                <ul className="mt-3 list-disc pl-5 text-sm leading-relaxed text-slate-300 print:text-slate-700">
                  {resumeData.awards.items.map((a, idx) => (
                    <li key={idx}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </article>
      </main>
    </div>
  )
}

