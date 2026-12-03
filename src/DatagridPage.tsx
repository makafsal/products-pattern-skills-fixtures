import { useMemo } from 'react';
import { Datagrid, useDatagrid } from '@carbon/ibm-products';

export default function DatagridPage() {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Status', accessor: 'status' },
      { Header: 'Region', accessor: 'region' },
    ],
    []
  );
  const data = useMemo(
    () => [
      { name: 'Cluster A', status: 'Running', region: 'us-south' },
      { name: 'Cluster B', status: 'Stopped', region: 'eu-de' },
      { name: 'Cluster C', status: 'Running', region: 'jp-tok' },
    ],
    []
  );

  const datagridState = useDatagrid({ columns, data });

  return (
    <div className="fixture-page">
      <h2>Datagrid</h2>
      <Datagrid datagridState={datagridState} />
    </div>
  );
}
