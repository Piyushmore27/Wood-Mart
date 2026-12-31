import { describe, expect, it } from 'vitest'
import { products, categories } from './mockData'

describe('WoodMart demo data', () => {
  it('provides products and categories', () => {
    expect(products.length).toBeGreaterThan(0)
    expect(categories.length).toBeGreaterThan(0)
  })

  it('keeps product ids unique', () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length)
  })
})