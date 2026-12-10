import { useState } from 'react';
import { Button } from '@carbon/react';
import { ImportModal } from '@carbon/ibm-products';

export default function ImportModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>ImportModal</h2>
      <Button onClick={() => setOpen(true)}>Import data</Button>
      <ImportModal
        open={open}
        title="Import data"
        description="Upload a CSV or JSON file."
        accept={['.csv', '.json']}
        maxFileSize={1048576}
        inputId="import-input"
        inputLabel="Import from URL"
        inputButtonText="Add"
        fileDropHeader="Drag and drop a file"
        fileDropLabel="or click to upload"
        defaultErrorHeader="Import failed"
        defaultErrorBody="Something went wrong. Try again."
        primaryButtonText="Import"
        secondaryButtonText="Cancel"
        onClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
      />
    </div>
  );
}
