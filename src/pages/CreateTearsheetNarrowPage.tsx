import { useState } from 'react';
import { Button, TextInput } from '@carbon/react';
import { CreateTearsheetNarrow } from '@carbon/ibm-products';

export default function CreateTearsheetNarrowPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>CreateTearsheetNarrow</h2>
      <Button onClick={() => setOpen(true)}>Create bucket</Button>
      <CreateTearsheetNarrow
        open={open}
        title="Create bucket"
        description="Buckets store your objects."
        label="Storage"
        formTitle="Bucket settings"
        formDescription="Choose a unique bucket name."
        primaryButtonText="Create"
        secondaryButtonText="Cancel"
        onRequestClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
      >
        <TextInput id="bucket-name" labelText="Bucket name" />
      </CreateTearsheetNarrow>
    </div>
  );
}
