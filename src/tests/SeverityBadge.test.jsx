import { describe, it, expect } from 'vitest'

import {
  render,
  screen
} from '@testing-library/react'

import SeverityBadge from '../components/SeverityBadge'

describe('SeverityBadge Component', () => {

  it('should display critical severity', () => {

    render(
      <SeverityBadge severity="Critical" />
    )

    expect(
      screen.getByText('Critical')
    ).toBeInTheDocument()

  })

  it('should display high severity', () => {

    render(
      <SeverityBadge severity="High" />
    )

    expect(
      screen.getByText('High')
    ).toBeInTheDocument()

  })

  it('should display medium severity', () => {

    render(
      <SeverityBadge severity="Medium" />
    )

    expect(
      screen.getByText('Medium')
    ).toBeInTheDocument()

  })

  it('should display low severity', () => {

    render(
      <SeverityBadge severity="Low" />
    )

    expect(
      screen.getByText('Low')
    ).toBeInTheDocument()

  })

})