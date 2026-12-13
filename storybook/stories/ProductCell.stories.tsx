import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ProductCell, ToneIconTile } from '@navanta-ai/design-system'
import { Armchair, Lamp } from '@phosphor-icons/react'

/** A made-up product photo, inline so the story needs no network. */
const PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="#e7e5e4"/><rect x="6" y="14" width="20" height="10" rx="2" fill="#a8a29e"/><rect x="8" y="8" width="16" height="8" rx="2" fill="#78716c"/></svg>',
  )

const meta = {
  title: 'Components/ProductCell',
  component: ProductCell,
  args: {
    code: 'SKU-48213',
    name: 'Oak side table, natural',
    thumbnail: <ToneIconTile icon={Armchair} tone="amber" />,
    href: '#',
    onOpen: fn(),
    isLoading: false,
  },
  decorators: [(Story) => <div style={{ width: 260 }}><Story /></div>],
} satisfies Meta<typeof ProductCell>

export default meta
type Story = StoryObj<typeof meta>

/** `href` and `onOpen`: a click opens in place, cmd/ctrl-click follows the link. */
export const Default: Story = {}

export const WithPhoto: Story = { args: { thumbnail: undefined, imageSrc: PHOTO } }

/** The photo fails to load: a package icon takes its place. */
export const PhotoFails: Story = { args: { thumbnail: undefined, imageSrc: 'data:image/png;base64,broken' } }

/** `href` only: a plain link. */
export const LinkOnly: Story = { args: { onOpen: undefined } }

/** Neither `href` nor `onOpen`: the code is plain text. */
export const NotALink: Story = { args: { href: undefined, onOpen: undefined, thumbnail: <ToneIconTile icon={Lamp} tone="blue" /> } }

/** No name and no thumbnail: just the code. */
export const CodeOnly: Story = { args: { name: undefined, thumbnail: undefined } }

export const Loading: Story = { args: { isLoading: true } }

/** Long code and name cut with "…"; hover shows the whole name. */
export const LongText: Story = {
  args: {
    code: 'SKU-48213-NATURAL-OAK-LARGE-0042',
    name: 'Oak side table with two drawers and brass handles, natural finish, large',
  },
  decorators: [(Story) => <div style={{ width: 200 }}><Story /></div>],
}

/** In a clickable row: pressing the code doesn't open the row. */
export const InsideClickableRow: Story = {
  render: (args) => (
    <div
      onClick={() => console.info('Row opened')}
      className="flex items-center justify-between rounded-md border border-border px-3 py-2 hover:bg-muted"
    >
      <ProductCell {...args} />
      <span className="text-sm text-muted-foreground">12 units</span>
    </div>
  ),
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
}
