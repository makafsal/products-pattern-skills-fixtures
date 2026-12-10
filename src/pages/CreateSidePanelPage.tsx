import { useState } from 'react';
import { Button, TextInput, Select, SelectItem } from '@carbon/react';
import { CreateSidePanel } from '@carbon/ibm-products';

export default function CreateSidePanelPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>CreateSidePanel</h2>
      <Button onClick={() => setOpen(true)}>Add integration</Button>
      <CreateSidePanel
        id="create-side-panel"
        open={open}
        title="Add integration"
        subtitle="Connect an external service."
        formTitle="Integration details"
        formDescription="Provide the connection settings."
        primaryButtonText="Add"
        secondaryButtonText="Cancel"
        selectorPageContent="#root"
        selectorPrimaryFocus="#integration-name"
        onRequestClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
      >
        <TextInput id="integration-name" labelText="Name" />
        <Select id="integration-type" labelText="Type">
          <SelectItem value="slack" text="Slack" />
          <SelectItem value="webhook" text="Webhook" />
        </Select>
      </CreateSidePanel>
    </div>
  );
}
