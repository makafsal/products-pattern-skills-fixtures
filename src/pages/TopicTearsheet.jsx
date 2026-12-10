import { useState } from 'react';
import { Button, TextInput, Toggle } from '@carbon/react';
import { CreateTearsheet, CreateTearsheetStep } from '@carbon/ibm-products';

export default function TopicTearsheet() {
  const [open, setOpen] = useState(false);
  const [topicName, setTopicName] = useState('');
  const [partitions, setPartitions] = useState('1');

  const validatePartitions = () =>
    new Promise((resolve, reject) => {
      setTimeout(() => (Number(partitions) > 0 ? resolve() : reject()), 300);
    });

  return (
    <div className="fixture-page">
      <h2>Topic tearsheet (JSX)</h2>
      <Button onClick={() => setOpen(true)}>Create topic</Button>
      <CreateTearsheet
        open={open}
        title="Create topic"
        description="Set up a new topic in three steps."
        label="Topics"
        submitButtonText="Create"
        cancelButtonText="Cancel"
        backButtonText="Back"
        nextButtonText="Next"
        onClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
      >
        <CreateTearsheetStep
          title="Topic name"
          hasFieldset={false}
          disableSubmit={!topicName}
        >
          <TextInput
            id="topic-name"
            labelText="Topic name"
            value={topicName}
            onChange={(e) => setTopicName(e.target.value)}
          />
        </CreateTearsheetStep>
        <CreateTearsheetStep
          title="Partitions"
          hasFieldset={false}
          onNext={validatePartitions}
        >
          <TextInput
            id="partitions"
            labelText="Partitions"
            type="number"
            value={partitions}
            onChange={(e) => setPartitions(e.target.value)}
          />
        </CreateTearsheetStep>
        <CreateTearsheetStep title="Retention" hasFieldset={false}>
          <Toggle id="compaction" labelText="Log compaction" />
        </CreateTearsheetStep>
      </CreateTearsheet>
    </div>
  );
}
