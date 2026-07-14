import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  window.localStorage.clear()
  window.sessionStorage.clear()
  window.history.replaceState(null, '', '#/home')
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Pain, Explained app', () => {
  it('renders the validating home route and draft status', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /Your pain is real/i })).toBeInTheDocument()
    expect(screen.getByText('Draft—awaiting clinical review')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /New or suddenly worse symptoms/i })
      .some((link) => link.getAttribute('href') === '#/safety')).toBe(true)
  })

  it('opens the 60-second summary with evidence-linked content', async () => {
    const user = userEvent.setup()
    render(<App />)
    const trigger = screen.getByRole('button', { name: /Explain it in 60 seconds/i })
    await user.click(trigger)
    expect(screen.getByRole('heading', { name: 'The short version' })).toBeInTheDocument()
    expect(screen.getByText(/Pain is protection, not a damage meter/i)).toBeInTheDocument()
    await waitFor(() => expect(screen.getByRole('button', { name: /Close 60-second summary/i })).toHaveFocus())
    fireEvent.keyDown(document, { key: 'Escape' })
    await waitFor(() => expect(trigger).toHaveFocus())
  })

  it('moves between hash routes and focuses the new main view', async () => {
    render(<App />)
    window.location.hash = '#/types'
    fireEvent(window, new HashChangeEvent('hashchange'))
    await waitFor(() => expect(screen.getByRole('heading', { level: 1, name: /Pain can be described by time/i })).toBeInTheDocument())
    await waitFor(() => expect(document.getElementById('main')).toHaveFocus())
  })

  it('filters the treatment explorer and exposes evidence details', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#/treatment')
    render(<App />)
    expect(screen.getByText(/Showing 14 of 14 tools/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Medication' }))
    expect(screen.getByText(/Showing 4 of 14 tools/i)).toBeInTheDocument()
    const opioidSummary = screen.getByText('Opioids').closest('summary')
    expect(opioidSummary).not.toBeNull()
    await user.click(opioidSummary!)
    expect(screen.getByText(/No eligible randomized trials established long-term benefit/i)).toBeVisible()
  })

  it('keeps toolkit text in session storage unless persistent save is chosen', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#/toolkit')
    render(<App />)
    const field = screen.getByLabelText(/Activities, people, roles, or goals/i)
    fireEvent.change(field, { target: { value: 'Return to art club' } })
    await waitFor(() => expect(JSON.parse(window.sessionStorage.getItem('pain-toolkit-session') || '{}').matters).toBe('Return to art club'))
    expect(window.localStorage.getItem('pain-toolkit-saved')).toBeNull()
    await user.click(screen.getByRole('checkbox', { name: /Save on this device/i }))
    await waitFor(() => expect(JSON.parse(window.localStorage.getItem('pain-toolkit-saved') || '{}').matters).toBe('Return to art club'))
  })

  it('does not assume a country on the safety page and updates explicit region choice', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#/safety')
    render(<App />)
    const selector = screen.getByLabelText('Your region')
    expect(selector).toHaveValue('0')
    expect(screen.getByText(/Call your local emergency service/i)).toBeInTheDocument()
    await user.selectOptions(selector, '1')
    expect(screen.getByRole('link', { name: 'Call 911' })).toHaveAttribute('href', 'tel:911')
    expect(document.querySelector('a[href="tel:988"]')).toBeInTheDocument()
  })

  it('applies accessible reading settings without collecting an account', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Display/i }))
    await user.click(screen.getByRole('checkbox', { name: /Dark mode/i }))
    await user.click(screen.getByRole('checkbox', { name: /Reduce motion/i }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.dataset.reduceMotion).toBe('true')
  })

  it('moves focus into the navigation drawer and restores it on Escape', async () => {
    const user = userEvent.setup()
    render(<App />)
    const trigger = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(trigger)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Close menu' })).toHaveFocus())
    fireEvent.keyDown(document, { key: 'Escape' })
    await waitFor(() => expect(trigger).toHaveFocus())
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('supports arrow-key navigation and roving focus in mechanism tabs', async () => {
    window.history.replaceState(null, '', '#/types')
    render(<App />)
    const tabs = screen.getAllByRole('tab')
    tabs[0].focus()
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' })
    await waitFor(() => expect(tabs[1]).toHaveFocus())
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveAttribute('tabindex', '-1')
  })

  it('reports a blocked persistent toolkit save without claiming success', async () => {
    const user = userEvent.setup()
    const originalSetItem = Storage.prototype.setItem
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, key: string, value: string) {
      if (key === 'pain-toolkit-saved') throw new DOMException('Storage blocked', 'QuotaExceededError')
      return originalSetItem.call(this, key, value)
    })
    window.history.replaceState(null, '', '#/toolkit')
    render(<App />)
    const save = screen.getByRole('checkbox', { name: /Save on this device/i })
    await user.click(save)
    expect(save).not.toBeChecked()
    expect(screen.getByText(/could not save a persistent copy/i)).toHaveAttribute('role', 'status')
  })

  it('reports when browser storage does not confirm toolkit removal', async () => {
    const user = userEvent.setup()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const originalRemoveItem = Storage.prototype.removeItem
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(function (this: Storage, key: string) {
      if (key === 'pain-toolkit-saved' || key === 'pain-toolkit-session') throw new DOMException('Storage blocked', 'SecurityError')
      return originalRemoveItem.call(this, key)
    })
    window.history.replaceState(null, '', '#/toolkit')
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Clear my toolkit/i }))
    expect(screen.getByText(/did not confirm removal of saved storage/i)).toHaveAttribute('role', 'status')
  })
})
