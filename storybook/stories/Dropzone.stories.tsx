import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Dropzone, dropzoneUid, type DropzoneFile, type DropzoneProps } from '@navanta-ai/design-system'

function sampleFile(name: string, sizeInBytes: number, type: string): DropzoneFile {
  return { file: new File([new Uint8Array(sizeInBytes)], name, { type }), id: dropzoneUid() }
}

const SAMPLE_FILES: DropzoneFile[] = [
  sampleFile('Floor-and-More-Nov-statement.pdf', 248_000, 'application/pdf'),
  sampleFile('Carpet-Barn-credit-memo.docx', 61_400, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
  sampleFile('Dalton-DC-receiving-photo.jpg', 1_840_000, 'image/jpeg'),
]

/** Dropzone leaves the file list to its caller; keep it in local state so adding and removing work. */
function StatefulDropzone(props: DropzoneProps) {
  const [files, setFiles] = useState<DropzoneFile[]>(props.files ?? [])
  useEffect(() => setFiles(props.files ?? []), [props.files])
  return (
    <Dropzone
      {...props}
      files={files}
      onFilesAdded={(added) => {
        setFiles((previous) => [...previous, ...added.map((file) => ({ file, id: dropzoneUid() }))])
        props.onFilesAdded?.(added)
      }}
      onFileRemove={(id) => {
        setFiles((previous) => previous.filter((entry) => entry.id !== id))
        props.onFileRemove?.(id)
      }}
    />
  )
}

const meta = {
  title: 'Components/Dropzone',
  component: Dropzone,
  args: {
    variant: 'box',
    label: 'Upload dealer documents',
    description: 'PDF, DOCX or images up to 5 MB',
    maxSize: 5 * 1024 * 1024,
    multiple: true,
    disabled: false,
    files: [],
    onFilesAdded: fn(),
    onFileRemove: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['box', 'button'] },
    files: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  render: (args) => <StatefulDropzone {...args} />,
} satisfies Meta<typeof Dropzone>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithFiles: Story = { args: { files: SAMPLE_FILES } }
export const SingleFile: Story = {
  args: { multiple: false, label: 'Upload the signed price list', description: 'One PDF up to 5 MB', accept: '.pdf,application/pdf' },
}
/** Try a file over 100 KB to see the size error. */
export const SmallSizeLimit: Story = { args: { maxSize: 100 * 1024, description: 'CSV up to 100 KB', accept: '.csv,text/csv' } }
export const Disabled: Story = { args: { disabled: true } }

export const ButtonVariant: Story = {
  args: { variant: 'button', label: 'Upload CSV', description: undefined, accept: '.csv,text/csv', multiple: false },
}
export const ButtonWithDescription: Story = {
  args: { variant: 'button', label: 'Upload CSV', description: 'One SKU per row: code, store, units', accept: '.csv,text/csv', multiple: false },
}
export const ButtonDisabled: Story = { args: { variant: 'button', label: 'Upload CSV', description: undefined, disabled: true } }

export const ButtonInAHeading: Story = {
  args: { variant: 'button', label: 'Upload CSV', description: undefined, accept: '.csv,text/csv', multiple: false },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
      <span style={{ fontSize: 14, fontWeight: 600 }}>SKUs · 1,204</span>
      <StatefulDropzone {...args} />
    </div>
  ),
}
