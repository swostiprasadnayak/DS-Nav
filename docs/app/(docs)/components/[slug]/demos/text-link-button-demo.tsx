'use client'

import { TextLinkButton, type TextLinkButtonFocusIndicator } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const STORE_NAME = 'The Outlet Shoppes At Gettysburg'

export function TextLinkButtonDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { TextLinkButton } from '@navanta-ai/design-system'\n\n<TextLinkButton title="${STORE_NAME}"${props.size !== '14' ? ` size={${props.size}}` : ''}${props.weight !== '500' ? ` weight={${props.weight}}` : ''}${props.isTruncated ? '' : ' isTruncated={false}'}${props.focusIndicator !== 'underline' ? ` focusIndicator="${props.focusIndicator}"` : ''} onClick={openStore}>\n  ${STORE_NAME}\n</TextLinkButton>`
        }
        renderPreview={(props) => (
          <span style={{ display: 'block', width: 180 }}>
            <TextLinkButton
              title={STORE_NAME}
              size={Number(props.size)}
              weight={Number(props.weight)}
              isTruncated={Boolean(props.isTruncated)}
              focusIndicator={props.focusIndicator as TextLinkButtonFocusIndicator}
            >
              {STORE_NAME}
            </TextLinkButton>
          </span>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Default (truncated in a 180px cell) · whole · 12px at 400</span>
        <div className="flex flex-wrap items-center gap-10">
          <span style={{ display: 'block', width: 180 }}>
            <TextLinkButton title={STORE_NAME}>{STORE_NAME}</TextLinkButton>
          </span>
          <TextLinkButton isTruncated={false}>{STORE_NAME}</TextLinkButton>
          <TextLinkButton size={12} weight={400}>View the list</TextLinkButton>
        </div>
      </div>
    </div>
  )
}
