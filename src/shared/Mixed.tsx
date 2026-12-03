import { useState } from 'react';
import { Button } from '@carbon/react';
import {
  CreateModal,
  RemoveModal,
  NoDataEmptyState,
  Tearsheet,
  PageHeader,
} from '@carbon/ibm-products';

export default function Mixed() {
  const [createOpen, setCreateOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title={{ text: 'Mixed imports' }}
        breadcrumbs={[{ key: 'home', label: 'Home', href: '#' }]}
        breadcrumbOverflowAriaLabel="Show more breadcrumbs"
      />
      <div className="fixture-page">
        <Button onClick={() => setCreateOpen(true)}>Create</Button>{' '}
        <Button kind="danger" onClick={() => setRemoveOpen(true)}>
          Remove
        </Button>{' '}
        <Button kind="tertiary" onClick={() => setSheetOpen(true)}>
          Tearsheet
        </Button>
        <NoDataEmptyState
          illustrationTheme="light"
          title="Nothing here"
          subtitle="Create something to get started."
        />
      </div>
      <CreateModal
        open={createOpen}
        title="Create item"
        description="Create a new item."
        primaryButtonText="Create"
        secondaryButtonText="Cancel"
        selectorPrimaryFocus="#mixed-focus"
        onRequestClose={() => setCreateOpen(false)}
        onRequestSubmit={() => setCreateOpen(false)}
      />
      <RemoveModal
        open={removeOpen}
        title="Remove item"
        resourceName="item-1"
        body="This cannot be undone."
        iconDescription="Close"
        onClose={() => setRemoveOpen(false)}
        onRequestSubmit={() => setRemoveOpen(false)}
      />
      <Tearsheet
        open={sheetOpen}
        title="Tearsheet"
        closeIconDescription="Close"
        onClose={() => setSheetOpen(false)}
      >
        <p>Content</p>
      </Tearsheet>
    </div>
  );
}
