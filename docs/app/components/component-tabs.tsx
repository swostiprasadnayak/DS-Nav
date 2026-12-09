'use client'

import React, { useState } from 'react'
import { Tabs } from '@navanta-ai/design-system'
import type { ComponentMeta } from '@/lib/component-registry'
import { CodeTabs } from './code-tabs'
import { DynamicCodeBlock } from './dynamic-code-block'
import { PropsTable } from './props-table'
import { COMPONENT_VERSIONS } from '@/lib/component-versions'
import { COMPONENT_A11Y, COMPONENT_ANATOMY, COMPONENT_GUIDES } from '@/lib/component-guides'
import { ComponentGuideView } from './component-guide'
import { ComponentA11yView } from './component-a11y'
import { ComponentAnatomyView } from './component-anatomy'

interface ComponentTabsProps {
  component: ComponentMeta
  children: React.ReactNode
}

export function ComponentTabs({ component, children }: ComponentTabsProps) {
  const [activeTab, setActiveTab] = useState('overview')
  const [openVersion, setOpenVersion] = useState<string | null>(null)

  const TABS = [
    { id: 'overview', label: 'Overview' },
    ...(COMPONENT_ANATOMY[component.slug] ? [{ id: 'anatomy', label: 'Anatomy' }] : []),
    { id: 'guidelines', label: 'Guidelines' },
    { id: 'accessibility', label: 'Accessibility' },
  ]
  const versions = COMPONENT_VERSIONS[component.slug] ?? []
  if (versions.length) TABS.push({ id: 'versions', label: `Versions (${versions.length})` })
  const h2 = 'text-[16px] font-medium text-[#161616] dark:text-foreground'

  return (
    <div className="space-y-8">
      {/* ── Native Tab Navigation ── */}
      <Tabs
        tabs={TABS}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="underline"
        className="mb-8"
      />

      {/* ── Tab 1: Overview ── */}
      {activeTab === 'overview' && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="space-y-4">
            <h2 className="text-[16px] font-medium text-[#161616] dark:text-foreground">
              Examples
            </h2>
            {children}
          </div>

          <div className="space-y-4">
            <h2 className="text-[16px] font-medium text-[#161616] dark:text-foreground">
              Installation
            </h2>
            <CodeTabs
              tabs={[
                {
                  label: 'CLI',
                  code: `npx @navanta-ai/design-system add ${component.slug}`,
                  lang: 'bash',
                },
                {
                  label: 'Manual',
                  code: `// Ensure you have configured @navanta-ai/design-system in your project first.\n// Copy the component code from the repository into your project:\n// components/ui/${component.slug}.tsx`,
                  lang: 'tsx',
                },
              ]}
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-[16px] font-medium text-[#161616] dark:text-foreground">
              Usage
            </h2>
            <DynamicCodeBlock
              code={
                component.usageExample ??
                `import { ${component.importName} } from '@navanta-ai/design-system'\n\nexport default function Example() {\n  return <${component.importName} />\n}`
              }
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-[16px] font-medium text-[#161616] dark:text-foreground">
              API Reference
            </h2>
            <PropsTable props={component.props} />
          </div>
        </div>
      )}

      {/* ── Anatomy ── */}
      {activeTab === 'anatomy' && COMPONENT_ANATOMY[component.slug] && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <ComponentAnatomyView slug={component.slug} anatomy={COMPONENT_ANATOMY[component.slug]} />
        </div>
      )}

      {/* ── Tab 2: Guidelines ── */}
      {activeTab === 'guidelines' && COMPONENT_GUIDES[component.slug] && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <ComponentGuideView slug={component.slug} guide={COMPONENT_GUIDES[component.slug]} />
        </div>
      )}
      {activeTab === 'guidelines' && !COMPONENT_GUIDES[component.slug] && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h2 className="text-[16px] font-medium text-[#161616] dark:text-foreground border-b border-[#dcdcdc] dark:border-border pb-2">
            Design Guidelines
          </h2>
          <div className="text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground">
            {component.guidelines ? (
              <p>{component.guidelines}</p>
            ) : (
              <p>
                Guidelines and specific design spacings for the <strong>{component.name}</strong>{' '}
                component are currently being drafted. Check back soon for detailed layout
                principles, do's and don'ts, and usage metrics.
              </p>
            )}
          </div>
        </div>
      )}

      {/* ── Tab 3: Accessibility ── */}
      {activeTab === 'accessibility' && COMPONENT_A11Y[component.slug] && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <ComponentA11yView slug={component.slug} a11y={COMPONENT_A11Y[component.slug]} />
        </div>
      )}
      {activeTab === 'accessibility' && !COMPONENT_A11Y[component.slug] && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h2 className="text-[16px] font-medium text-[#161616] dark:text-foreground border-b border-[#dcdcdc] dark:border-border pb-2">
            Accessibility
          </h2>
          <div className="text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground">
            {component.accessibility ? (
              <p>{component.accessibility}</p>
            ) : (
              <p>
                Accessibility (a11y) notes for <strong>{component.name}</strong> are pending.
                Standard keyboard navigation and screen reader (ARIA) compliance rules should be
                applied natively based on the WAI-ARIA guidelines.
              </p>
            )}
          </div>
        </div>
      )}
      {/* ── Tab 4: Versions ── */}
      {activeTab === 'versions' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {versions.map((v) => (
              <div
                key={v.id}
                role="button"
                tabIndex={0}
                onClick={() => setOpenVersion(v.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setOpenVersion(v.id)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-white text-left transition hover:border-[#161616]/30 hover:shadow-md dark:bg-background"
              >
                <div className="pointer-events-none relative h-[170px] overflow-hidden border-b border-border bg-[#fafafa] dark:bg-muted">
                  <div className="absolute left-4 top-4 w-[200%] origin-top-left scale-50" aria-hidden inert><v.Demo /></div>
                </div>
                <div className="space-y-0.5 px-4 py-3">
                  <div className="text-[14px] font-medium text-[#161616] dark:text-foreground">{v.label}</div>
                  <div className="text-[13px] text-muted-foreground">{v.whatsNew}</div>
                </div>
              </div>
            ))}
          </div>
          {(() => {
            const v = versions.find((x) => x.id === openVersion)
            if (!v) return null
            return (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6"
                onClick={() => setOpenVersion(null)}
                onKeyDown={(e) => e.key === 'Escape' && setOpenVersion(null)}
                role="dialog"
                aria-modal="true"
                aria-label={v.label}
              >
                <div
                  className="relative max-h-[90vh] w-full max-w-[960px] overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setOpenVersion(null)}
                    aria-label="Close"
                    className="absolute right-4 top-4 rounded-md px-2 py-1 text-[18px] text-muted-foreground hover:bg-[#f4f4f4]"
                  >
                    ×
                  </button>
                  <div className="space-y-8 text-[#161616]">
                    <div>
                      <h2 className="text-[18px] font-semibold">{v.label}</h2>
                      <p className="text-[13px] text-muted-foreground">{v.whatsNew} · {v.source}</p>
                    </div>
                    <div className="space-y-4">
                      <h3 className={h2}>Example</h3>
                      <div className="rounded-lg border border-border bg-white p-8"><v.Demo /></div>
                    </div>
                    <div className="space-y-4">
                      <h3 className={h2}>Installation</h3>
                      <CodeTabs tabs={[{ label: 'CLI', code: v.install ?? `npx @navanta-ai/design-system add ${component.slug}`, lang: 'bash' }]} />
                    </div>
                    <div className="space-y-4">
                      <h3 className={h2}>Usage</h3>
                      <DynamicCodeBlock code={v.usage} />
                    </div>
                    <div className="space-y-4">
                      <h3 className={h2}>API Reference</h3>
                      <PropsTable props={v.props as never} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      )}
    </div>
  )
}
