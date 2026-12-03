import { useState, type ReactNode } from 'react';
import { Button, TextInput, TextArea } from '@carbon/react';
import { CreateModal } from '@carbon/ibm-products';

export default function CreateModalPage() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = () => {
    console.log('Creating project', name);
    setOpen(false);
  };

  return (
    <div className="fixture-page">
      <h2>CreateModal</h2>
      <Button onClick={() => setOpen(true)}>Create project</Button>
      <CreateModal
        open={open}
        portalTarget={document.body as unknown as ReactNode}
        title="Create project"
        subtitle="Projects group your resources"
        description="Give your project a name so your team can find it later."
        primaryButtonText="Create"
        secondaryButtonText="Cancel"
        selectorPrimaryFocus="#project-name"
        disableSubmit={!name}
        onRequestClose={() => setOpen(false)}
        onRequestSubmit={handleSubmit}
      >
        <TextInput
          id="project-name"
          labelText="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextArea id="project-desc" labelText="Description" rows={3} />
      </CreateModal>
    </div>
  );
}
