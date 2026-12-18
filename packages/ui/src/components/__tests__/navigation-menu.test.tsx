import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from '../navigation-menu'

describe('NavigationMenu', () => {
  it('toggles dropdown content cleanly on click and closes on link click', () => {
    render(
      <NavigationMenu variant="cyberpunk">
        <NavigationMenuList>
          <NavigationMenuItem value="docs">
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/docs/button">
                Button Docs
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    )

    const trigger = screen.getByRole('button', { name: 'Components' })
    expect(screen.queryByText('Button Docs')).not.toBeInTheDocument()

    fireEvent.click(trigger)
    expect(screen.getByText('Button Docs')).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="navigation-menu"]'),
    ).toHaveAttribute('data-variant', 'cyberpunk')

    fireEvent.click(screen.getByText('Button Docs'))
    expect(screen.queryByText('Button Docs')).not.toBeInTheDocument()
  })
})
