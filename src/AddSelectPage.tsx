import { useState } from 'react';
import { Button } from '@carbon/react';
import { MultiAddSelect, SingleAddSelect } from '@carbon/ibm-products';

const items = {
  entries: [
    { id: '1', value: 'alpha', title: 'Alpha', subtitle: 'First item' },
    { id: '2', value: 'beta', title: 'Beta', subtitle: 'Second item' },
    { id: '3', value: 'gamma', title: 'Gamma', subtitle: 'Third item' },
  ],
  modifiers: { label: 'Role', options: ['Reader', 'Writer'] },
  sortBy: ['title'],
  filterBy: [],
};

export default function AddSelectPage() {
  const [multiOpen, setMultiOpen] = useState(false);
  const [singleOpen, setSingleOpen] = useState(false);

  return (
    <div className="fixture-page">
      <h2>AddSelect</h2>
      <Button onClick={() => setMultiOpen(true)}>Add multiple</Button>{' '}
      <Button onClick={() => setSingleOpen(true)}>Add one</Button>
      <MultiAddSelect
        open={multiOpen}
        title="Add items"
        description="Select one or more items."
        itemsLabel="Items"
        items={items}
        globalSearchLabel="Search items"
        globalSearchPlaceholder="Find an item"
        onCloseButtonText="Cancel"
        onSubmitButtonText="Add"
        onClose={() => setMultiOpen(false)}
        onSubmit={() => setMultiOpen(false)}
      />
      <SingleAddSelect
        open={singleOpen}
        title="Choose an item"
        description="Select exactly one item."
        itemsLabel="Items"
        items={{ entries: items.entries }}
        globalSearchLabel="Search items"
        globalSearchPlaceholder="Find an item"
        onCloseButtonText="Cancel"
        onSubmitButtonText="Choose"
        onClose={() => setSingleOpen(false)}
        onSubmit={() => setSingleOpen(false)}
      />
    </div>
  );
}
