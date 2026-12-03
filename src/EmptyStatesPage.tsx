import { NotFoundEmptyState, NoDataEmptyState } from '@carbon/ibm-products';

export default function EmptyStatesPage() {
  return (
    <div className="fixture-page">
      <h2>Empty states</h2>
      <NotFoundEmptyState
        illustrationTheme="light"
        title="Page not found"
        subtitle="We could not find the page you requested."
        action={{
          text: 'Go home',
          onClick: () => console.log('home'),
        }}
      />
      <NoDataEmptyState
        illustrationTheme="light"
        title="No data yet"
        subtitle="Data will appear here once your service starts reporting."
      />
    </div>
  );
}
