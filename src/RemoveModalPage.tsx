import { useState } from 'react';
import { Button } from '@carbon/react';
import { RemoveModal } from '@carbon/ibm-products';

export default function RemoveModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>RemoveModal</h2>
      <Button kind="danger" onClick={() => setOpen(true)}>
        Remove service
      </Button>
      <RemoveModal
        open={open}
        title="Remove service"
        label="Services"
        resourceName="payments-api"
        body="Removing this service cannot be undone."
        iconDescription="Close"
        textConfirmation
        inputLabelText="Type payments-api to confirm"
        inputPlaceholderText="payments-api"
        inputInvalidText="The name does not match"
        primaryButtonText="Remove"
        secondaryButtonText="Cancel"
        onClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
      />
    </div>
  );
}
