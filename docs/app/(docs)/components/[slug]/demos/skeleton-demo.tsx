'use client'

import { Card, CardContent, CardHeader, CardTitle, Skeleton, SkeletonGroup } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import { DynamicCodeBlock } from '@/app/components/dynamic-code-block'
import type { ComponentMeta } from '@/lib/component-registry'

const CARD_SKELETON_CODE = `import { Card, CardContent, CardHeader, CardTitle, Skeleton, SkeletonGroup } from '@navanta-ai/design-system'

// Keep the real chrome (Card + title) and skeleton only the content, inside the
// same layout the loaded state uses so nothing shifts when the data lands.
export function SupplierCard({ supplier, isLoading }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Supplier</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <SkeletonGroup label="Loading supplier…" className="flex items-center gap-3">
            <Skeleton variant="circular" />
            <div className="flex-1">
              <Skeleton count={2} />
            </div>
          </SkeletonGroup>
        ) : (
          <SupplierSummary supplier={supplier} />
        )}
      </CardContent>
    </Card>
  )
}`

export function SkeletonDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        defaultChildren=""
        renderPreview={(props) => (
          <div className="w-full max-w-sm mx-auto">
            <Skeleton
              variant={(props.variant as 'text' | 'circular' | 'rectangular' | 'rounded') || 'text'}
              animate={props.animate as boolean | undefined}
              count={props.variant === 'text' ? 3 : 1}
              width={props.variant === 'circular' ? 56 : '100%'}
              height={
                props.variant === 'circular'
                  ? 56
                  : props.variant === 'rectangular' || props.variant === 'rounded'
                    ? 160
                    : undefined
              }
            />
          </div>
        )}
      />

      {/* Accessible loading region + card-level composition */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Accessible loading region · card composition
        </span>
        <p className="text-sm text-muted-foreground">
          Skeleton blocks are <code>aria-hidden</code>. Wrap a loading region in <code>SkeletonGroup</code> so screen
          readers hear one polite &ldquo;Loading…&rdquo; status (<code>role=&quot;status&quot;</code>,{' '}
          <code>aria-busy</code>, visually hidden <code>label</code>). The pulse stops when the user prefers reduced
          motion.
        </p>
        <div className="overflow-hidden rounded-xl border border-border">
          <div className="flex min-h-[220px] items-center justify-center bg-background p-6">
            <Card className="w-full max-w-[340px]">
              <CardHeader>
                <CardTitle>Supplier</CardTitle>
              </CardHeader>
              <CardContent>
                <SkeletonGroup label="Loading supplier…" className="flex items-center gap-3">
                  <Skeleton variant="circular" />
                  <div className="flex-1">
                    <Skeleton count={2} />
                  </div>
                </SkeletonGroup>
              </CardContent>
            </Card>
          </div>
          <div className="relative border-t border-border">
            <DynamicCodeBlock code={CARD_SKELETON_CODE} />
          </div>
        </div>
      </div>
    </div>
  )
}
