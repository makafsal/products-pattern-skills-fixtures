import { useState } from 'react';
import { Button } from '@carbon/react';
import { APIKeyModal } from '@carbon/ibm-products';

export default function ApiKeyPage() {
  const [open, setOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');

  const handleGenerate = (name: string) => {
    console.log('Generating key for', name);
    setApiKey('sk_live_1234567890abcdef');
  };

  // APIKeyModal builds the download link itself from `downloadBodyText`
  const buildDownloadBody = () => JSON.stringify({ name: 'my-service-key', apiKey });

  return (
    <div className="fixture-page">
      <h2>APIKeyModal</h2>
      <Button onClick={() => setOpen(true)}>Generate API key</Button>
      <APIKeyModal
        open={open}
        onClose={() => setOpen(false)}
        onRequestGenerate={handleGenerate}
        modalLabel="Service credentials"
        apiKeyName="my-service-key"
        apiKey={apiKey}
        body="Your API key lets applications access this service."
        generateTitle="Generate API key"
        generateButtonText="Generate"
        generateSuccessTitle="API key generated"
        generateSuccessBody="Copy the key now. You will not see it again."
        closeButtonText="Close"
        copyButtonText="Copy"
        copyIconDescription="Copy API key"
        nameLabel="Name"
        nameHelperText="Use a descriptive name."
        nameRequired
        hasDownloadLink
        previousStepButtonText="Back"
        nextStepButtonText="Next"
        editButtonText="Save"
        editSuccess={false}
        editSuccessMessage="API key updated"
        downloadLinkText="Download as JSON"
        downloadFileName="api-key"
        downloadFileType="json"
        downloadBodyText={buildDownloadBody()}
      />
    </div>
  );
}
