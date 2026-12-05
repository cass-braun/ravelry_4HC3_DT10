import { AppShell } from '@mantine/core'
import { Outlet } from 'react-router'
import { TopBar } from '../../organisms/TopBar'

export function AppLayout() {
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <TopBar />
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  )
}
