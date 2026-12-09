import type React from 'react'
import type { AnatomyMarker } from '../anatomy-diagram'

/** A live Do / Don't pair. Order matches the captions in the component's docs file. */
export type Pair = { do: React.ReactNode; dont: React.ReactNode }

/** A component's live visuals, one file per component in this folder. */
export type ComponentDemos = {
  /** Guidelines tab Do / Don't, same order as guide.doDont. */
  guide?: Pair[]
  /** Accessibility tab Do / Don't, same order as a11y.doDont. */
  a11y?: Pair[]
  /** Anatomy diagrams, same order as anatomy.diagrams; one marker per part. */
  anatomy?: { markers: AnatomyMarker[]; view: React.ReactNode; height?: number }[]
  /** Small preview shown when another component lists this one under Related. */
  preview?: React.ReactNode
}
