import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { useState } from 'react'
import { ChoiceMenu } from './ChoiceMenu'

const options = [
  { value: 'name', label: 'Name' },
  { value: 'priceAsc', label: 'Price: low to high' },
  { value: 'priceDesc', label: 'Price: high to low' },
] as const

function ChoiceMenuHarness() {
  const [value, setValue] = useState<(typeof options)[number]['value']>('name')

  return (
    <ChoiceMenu
      ariaLabel="Sort products"
      options={options}
      value={value}
      onChange={setValue}
    />
  )
}

afterEach(() => {
  cleanup()
})

describe('ChoiceMenu', () => {
  it('selects an option from its visible content', async () => {
    const user = userEvent.setup()
    render(<ChoiceMenuHarness />)

    await user.click(
      screen.getByRole('button', { name: 'Sort products: Name' }),
    )
    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'Name' })).toHaveFocus()
    })

    await user.click(screen.getByText('Price: low to high', { exact: true }))

    expect(
      screen.getByRole('button', {
        name: 'Sort products: Price: low to high',
      }),
    ).toHaveFocus()
    expect(
      screen.queryByRole('group', { name: 'Sort products' }),
    ).not.toBeInTheDocument()
  })

  it('closes after clicking the already selected option', async () => {
    const user = userEvent.setup()
    render(<ChoiceMenuHarness />)

    await user.click(
      screen.getByRole('button', { name: 'Sort products: Name' }),
    )
    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'Name' })).toHaveFocus()
    })

    await user.click(
      within(screen.getByRole('group', { name: 'Sort products' })).getByText(
        'Name',
        { exact: true },
      ),
    )

    expect(
      screen.queryByRole('group', { name: 'Sort products' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Sort products: Name' }),
    ).toHaveFocus()
  })

  it('navigates options with the keyboard and closes on confirmation', async () => {
    const user = userEvent.setup()
    render(<ChoiceMenuHarness />)

    await user.click(
      screen.getByRole('button', { name: 'Sort products: Name' }),
    )
    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'Name' })).toHaveFocus()
    })

    await user.keyboard('{ArrowDown}{ArrowDown}')

    const selected = screen.getByRole('radio', {
      name: 'Price: high to low',
    })
    expect(selected).toBeChecked()
    expect(selected).toHaveFocus()
    expect(
      screen.getByRole('group', { name: 'Sort products' }),
    ).toBeInTheDocument()

    await user.keyboard('{Enter}')

    expect(
      screen.queryByRole('group', { name: 'Sort products' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: 'Sort products: Price: high to low',
      }),
    ).toHaveFocus()
  })
})
