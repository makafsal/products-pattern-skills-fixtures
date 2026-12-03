import { useState } from 'react';
import { Button } from '@carbon/react';
import { ExportModal } from '@carbon/ibm-products';

const extensions = [
  { extension: 'csv', description: 'Comma separated values' },
  { extension: 'json', description: 'JSON document' },
] as const;

export default function ExportModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>ExportModal</h2>
      <Button onClick={() => setOpen(true)}>Export report</Button>
      <ExportModal
        open={open}
        title="Export report"
        body="Choose a file name and format."
        filename="quarterly-report"
        inputType="text"
        inputLabel="File name"
        invalidInputText="A valid file name is required"
        preformattedExtensions={extensions}
        preformattedExtensionsLabel="File type"
        validExtensions={['csv', 'json']}
        primaryButtonText="Export"
        secondaryButtonText="Cancel"
        onClose={() => setOpen(false)}
        onRequestSubmit={(name) => {
          console.log('Exporting', name);
          setOpen(false);
        }}
      />
    </div>
  );
}
