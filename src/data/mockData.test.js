import { describe, expect, it } from 'vitest'
import { categories, products, suppliers } from './mockData'

describe('WoodMart mock data', () => {
  it('provides realistic product categories', () => {
    expect(categories.length).toBeGreaterThanOrEqual(6)
    expect(products.length).toBeGreaterThanOrEqual(8)
  })

  it('keeps suppliers and product locations populated', () => {
    expect(suppliers.every((supplier) => supplier.location && supplier.verified)).toBe(true)
    expect(products.every((product) => product.price > 0 && product.location)).toBe(true)
  })

  it('uses the supplied marine-grade plywood image for the plywood product', () => {
    const plywoodCategory = categories.find((category) => category.id === 'plywood')
    const marinePlywood = products.find((product) => product.id === 'p2')

    expect(plywoodCategory.image).toContain('marine-grade-plywood')
    expect(marinePlywood.image).toContain('marine-grade-plywood')
    expect(marinePlywood.images.every((image) => image === marinePlywood.image)).toBe(true)
  })

  it('uses the supplied solid oak door image for the door product', () => {
    const doorCategory = categories.find((category) => category.id === 'doors')
    const oakDoor = products.find((product) => product.id === 'p5')

    expect(doorCategory.image).toContain('solid-oak-door')
    expect(oakDoor.image).toContain('solid-oak-door')
    expect(oakDoor.images.every((image) => image === oakDoor.image)).toBe(true)
  })
})
