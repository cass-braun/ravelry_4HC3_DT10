import { Avatar, Group } from '@mantine/core'
import { Link } from 'react-router'
import { NavLink } from '../../atoms/NavLink'
import { useCurrentUser } from '../../../hooks/useCurrentUser'

export function TopBar() {
  const { accountType } = useCurrentUser()

  return (
    <Group component="nav" aria-label="Main" className="h-full justify-between px-4">
      <Group className="gap-6">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/community">Community</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        {accountType === 'creator' && <NavLink to="/creator">Creator</NavLink>}
      </Group>
      <Avatar component={Link} to="/profile" aria-label="Profile" />
    </Group>
  )
}
