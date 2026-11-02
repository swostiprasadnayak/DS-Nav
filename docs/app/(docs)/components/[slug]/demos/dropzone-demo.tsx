'use client'

import { Dropzone, dropzoneUid, type DropzoneFile } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'
import { useState } from 'react'

const BUTTON_VARIANT_CODE = `import { Dropzone } from '@navanta-ai/design-system'

// An outline small "Upload CSV" button over the hidden file input — same onFilesAdded API.
<Dropzone
  variant="button"
  label="Upload CSV"
  accept=".csv,text/csv"
  multiple={false}
  onFilesAdded={([file]) => readCsv(file)}
/>`

export function DropzoneDemo({ meta }: { meta: ComponentMeta }) {
  const [files, setFiles] = useState<DropzoneFile[]>([])
  const [csvFileNames, setCsvFileNames] = useState<string[]>([])

  const handleAdded = (newFiles: File[]) => {
    const fresh = newFiles.map((f) => ({ file: f, id: dropzoneUid() }))
    setFiles((prev) => [...prev, ...fresh])
  }

  const handleRemove = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      renderPreview={(props) => (
        <div className="w-full max-w-sm mx-auto">
          <Dropzone 
            onFilesAdded={handleAdded}
            files={files}
            onFileRemove={handleRemove}
            label="Upload documents"
            description="PDF, DOCX, or Images up to 5MB"
            maxSize={props.maxSize ? Number(props.maxSize) : 5 * 1024 * 1024}
            multiple={props.multiple !== false}
            disabled={props.disabled === true}
          />
        </div>
      )}
    />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">Button variant</h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => BUTTON_VARIANT_CODE}
          renderPreview={() => (
            <div className="flex w-full max-w-md items-start justify-between gap-3">
              <span className="text-[14px] font-semibold text-foreground">SKUs · {csvFileNames.length}</span>
              <Dropzone
                variant="button"
                label="Upload CSV"
                accept=".csv,text/csv"
                multiple={false}
                onFilesAdded={(addedFiles) =>
                  setCsvFileNames((previous) => [...previous, ...addedFiles.map((file) => file.name)])
                }
              />
            </div>
          )}
        />
      </div>
    </div>
  )
}
