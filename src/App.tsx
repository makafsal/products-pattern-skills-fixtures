import { useState, type ComponentType } from 'react';
import {
  Content,
  Header,
  HeaderName,
  SideNav,
  SideNavItems,
  SideNavLink,
  Theme,
} from '@carbon/react';
import CreateModalPage from './CreateModalPage';
import TopicTearsheet from './TopicTearsheet';
import CreateFullPagePage from './CreateFullPagePage';
import CreateSidePanelPage from './CreateSidePanelPage';
import CreateTearsheetNarrowPage from './CreateTearsheetNarrowPage';
import AboutModalPage from './AboutModalPage';
import ApiKeyPage from './ApiKeyPage';
import ExportModalPage from './ExportModalPage';
import ImportModalPage from './ImportModalPage';
import RemoveModalPage from './RemoveModalPage';
import EmptyStatesPage from './EmptyStatesPage';
import AddSelectPage from './AddSelectPage';
import EditTearsheetPage from './EditTearsheetPage';
import DatagridPage from './DatagridPage';
import TearsheetOnlyPage from './TearsheetOnlyPage';
import Mixed from './shared/Mixed';

const pages: { id: string; label: string; Component: ComponentType }[] = [
  { id: 'create-modal', label: 'CreateModal', Component: CreateModalPage },
  { id: 'topic-tearsheet', label: 'CreateTearsheet', Component: TopicTearsheet },
  { id: 'create-full-page', label: 'CreateFullPage', Component: CreateFullPagePage },
  { id: 'create-side-panel', label: 'CreateSidePanel', Component: CreateSidePanelPage },
  { id: 'create-tearsheet-narrow', label: 'CreateTearsheetNarrow', Component: CreateTearsheetNarrowPage },
  { id: 'about-modal', label: 'AboutModal', Component: AboutModalPage },
  { id: 'api-key', label: 'APIKeyModal', Component: ApiKeyPage },
  { id: 'export-modal', label: 'ExportModal', Component: ExportModalPage },
  { id: 'import-modal', label: 'ImportModal', Component: ImportModalPage },
  { id: 'remove-modal', label: 'RemoveModal', Component: RemoveModalPage },
  { id: 'empty-states', label: 'Empty states', Component: EmptyStatesPage },
  { id: 'add-select', label: 'AddSelect', Component: AddSelectPage },
  { id: 'edit-tearsheet', label: 'EditTearsheet', Component: EditTearsheetPage },
  { id: 'datagrid', label: 'Datagrid', Component: DatagridPage },
  { id: 'tearsheet-only', label: 'Tearsheet only', Component: TearsheetOnlyPage },
  { id: 'mixed', label: 'Mixed imports', Component: Mixed },
];

export default function App() {
  const [active, setActive] = useState(pages[0].id);
  const { Component } = pages.find((p) => p.id === active) ?? pages[0];

  return (
    <Theme theme="white">
      <Header aria-label="Pattern migration fixtures">
        <HeaderName href="#" prefix="Carbon">
          Pattern fixtures
        </HeaderName>
      </Header>
      <SideNav aria-label="Pages" expanded isChildOfHeader={false}>
        <SideNavItems>
          {pages.map((p) => (
            <SideNavLink
              key={p.id}
              href={`#${p.id}`}
              isActive={p.id === active}
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                setActive(p.id);
              }}
            >
              {p.label}
            </SideNavLink>
          ))}
        </SideNavItems>
      </SideNav>
      <Content>
        <Component />
      </Content>
    </Theme>
  );
}
