'use client'

import { Button, PageHeading } from '@navanta-ai/design-system'
import { UploadSimple } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

export function PageHeadingDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      codeTemplate={(props) => {
        const title = ((props.title as string) || 'Order Dashboard').trim() || 'Order Dashboard'
        const subtitle = ((props.subtitle as string) || '').trim()
        const subtitleProp = subtitle ? ` subtitle="${subtitle}"` : ''
        if (!props.actions) {
          return `import { PageHeading } from '@navanta-ai/design-system'

export default function Example() {
  return <PageHeading title="${title}"${subtitleProp} />
}`
        }
        return `import { Button, PageHeading } from '@navanta-ai/design-system'
import { UploadSimple } from '@phosphor-icons/react'

export default function Example() {
  return (
    <PageHeading
      title="${title}"${subtitleProp ? `\n     ${subtitleProp}` : ''}
      actions={<Button variant="outline" iconLeft={<UploadSimple />}>Upload a document</Button>}
    />
  )
}`
      }}
      renderPreview={(props) => {
        const title = ((props.title as string) || 'Order Dashboard').trim() || 'Order Dashboard'
        const subtitle = ((props.subtitle as string) || '').trim() || undefined
        return (
          <div className="w-full max-w-[640px]">
            <PageHeading
              title={title}
              subtitle={subtitle}
              actions={
                props.actions ? (
                  <Button variant="outline" iconLeft={<UploadSimple />}>
                    Upload a document
                  </Button>
                ) : undefined
              }
            />
          </div>
        )
      }}
    />
  )
}
