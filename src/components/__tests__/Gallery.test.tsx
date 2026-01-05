import React from 'react'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'

// Mock all nested components before importing
jest.mock('../ScaledCardRight', () => {
  return function MockScaledCardRight() {
    return <div data-testid="scaled-card-right">Scaled Card</div>
  }
})

jest.mock('../ClientQuote', () => {
  return function MockClientQuote() {
    return <div data-testid="client-quote">Client Quote</div>
  }
})

// Mock all image files
jest.mock('../../../assets/google.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/levis.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/spotify.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/netflix.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/patagonia.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/adyen.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/Triumph.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/fujitsu.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/Audi.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/TESLA.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/asos.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/Takeaway.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/summer land.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/banker.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/light.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/image4.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/rethinking.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/globalScale.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/holiday.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/letterpacks.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/JeromeBoateng.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/Zalando.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/Book.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/Delivering.png', () => ({ default: 'test-file-stub' }))
jest.mock('../../../assets/destination.png', () => ({ default: 'test-file-stub' }))

// Mock anime.js
jest.mock('../../utils/animations', () => ({
  animateGridItems: jest.fn(),
  fadeIn: jest.fn(),
  slideUp: jest.fn(),
  scrollReveal: jest.fn()
}))

import Gallery, { clientList } from '../Gallery'

describe('Gallery component', () => {
  test('exports clientList with expected length', () => {
    expect(Array.isArray(clientList)).toBe(true)
    expect(clientList.length).toBeGreaterThanOrEqual(4)
  })

  test('clientList has correct structure', () => {
    expect(clientList[0]).toHaveProperty('name')
    expect(clientList[0]).toHaveProperty('logo')
  })
})
