import { useState } from 'react';
import { Button } from '@carbon/react';
import { Tearsheet, PageHeader } from '@carbon/ibm-products';

export default function TearsheetOnlyPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title={{ text: 'Tearsheet only' }}
        breadcrumbs={[{ key: 'home', label: 'Home', href: '#' }]}
        breadcrumbOverflowAriaLabel="Show more breadcrumbs"
        subtitle="Uses Tearsheet and PageHeader directly"
      />
      <div className="fixture-page">
        <Button onClick={() => setOpen(true)}>Open tearsheet</Button>
        <Tearsheet
          open={open}
          title="Tearsheet"
          description="A plain tearsheet."
          closeIconDescription="Close"
          onClose={() => setOpen(false)}
          actions={[
            { label: 'Cancel', kind: 'secondary', onClick: () => setOpen(false) },
            { label: 'Save', kind: 'primary', onClick: () => setOpen(false) },
          ]}
        >
          <p>Tearsheet content</p>
        </Tearsheet>
      </div>
    </div>
  );
}
