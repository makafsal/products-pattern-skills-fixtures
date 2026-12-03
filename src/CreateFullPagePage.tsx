import { useState } from 'react';
import { Button, TextInput } from '@carbon/react';
import { CreateFullPage, CreateFullPageStep } from '@carbon/ibm-products';

export default function CreateFullPagePage() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');

  if (!show) {
    return (
      <div className="fixture-page">
        <h2>CreateFullPage</h2>
        <Button onClick={() => setShow(true)}>Start wizard</Button>
      </div>
    );
  }

  return (
    <CreateFullPage
      title="Create cluster"
      breadcrumbs={[{ key: 'home', label: 'Home', href: '#' }]}
      breadcrumbsOverflowAriaLabel="Show more breadcrumbs"
      nextButtonText="Next"
      backButtonText="Back"
      cancelButtonText="Cancel"
      submitButtonText="Create"
      modalTitle="Cancel creation"
      modalDescription="Your changes will be lost."
      modalSecondaryButtonText="Keep editing"
      modalDangerButtonText="Cancel creation"
      onClose={() => setShow(false)}
      onRequestSubmit={() => setShow(false)}
    >
      <CreateFullPageStep
        title="Details"
        hasFieldset={false}
        disableSubmit={!name}
      >
        <TextInput
          id="cluster-name"
          labelText="Cluster name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </CreateFullPageStep>
      <CreateFullPageStep title="Review" hasFieldset={false}>
        <p>Review the cluster details, then select Create.</p>
      </CreateFullPageStep>
    </CreateFullPage>
  );
}
