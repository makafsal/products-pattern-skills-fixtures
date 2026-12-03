import { useState } from 'react';
import { Button, TextInput } from '@carbon/react';
import { EditTearsheet, EditTearsheetForm } from '@carbon/ibm-products';

export default function EditTearsheetPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>EditTearsheet</h2>
      <Button onClick={() => setOpen(true)}>Edit settings</Button>
      <EditTearsheet
        open={open}
        title="Edit settings"
        description="Update your service settings."
        submitButtonText="Save"
        cancelButtonText="Cancel"
        sideNavAriaLabel="Edit settings navigation"
        onClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
      >
        <EditTearsheetForm
          title="General"
          description="Basic settings"
          fieldsetLegendText="General"
        >
          <TextInput id="service-name" labelText="Service name" />
        </EditTearsheetForm>
        <EditTearsheetForm
          title="Advanced"
          description="Advanced settings"
          fieldsetLegendText="Advanced"
        >
          <TextInput id="service-region" labelText="Region" />
        </EditTearsheetForm>
      </EditTearsheet>
    </div>
  );
}
