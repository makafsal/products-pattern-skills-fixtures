import { useState } from 'react';
import { Button, Link } from '@carbon/react';
import { AboutModal } from '@carbon/ibm-products';

export default function AboutModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>AboutModal</h2>
      <Button onClick={() => setOpen(true)}>About this product</Button>
      <AboutModal
        open={open}
        onClose={() => setOpen(false)}
        closeIconDescription="Close"
        logo={<strong>Acme</strong>}
        title="Acme Console"
        version="Version 1.2.3"
        links={[
          <Link key="terms" href="#terms">
            Terms of use
          </Link>,
          <Link key="privacy" href="#privacy">
            Privacy policy
          </Link>,
        ]}
        copyrightText="Copyright © 2026 Acme Corp. All rights reserved."
        additionalInfo="Acme Console is a registered trademark of Acme Corp."
      />
    </div>
  );
}
