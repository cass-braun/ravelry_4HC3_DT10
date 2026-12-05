import type { ReactNode } from 'react'
import { Anchor } from '@mantine/core'
import { NavLink as RouterNavLink } from 'react-router'

type NavLinkProps = {
  to: string
  children: ReactNode
  end?: boolean
}

export function NavLink({ to, children, end }: NavLinkProps) {
  return (
    <Anchor
      component={RouterNavLink}
      to={to}
      end={end}
      underline="hover"
      className="aria-[current=page]:font-semibold aria-[current=page]:underline"
    >
      {children}
    </Anchor>
  )
}
