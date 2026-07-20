import { describe, expect, it } from 'vitest'
import { resolveProductImage } from './product-image-manifest'

const demoSkus = [
  'PLENORA-BAG-NOMADA-01',
  'PLENORA-AUDIO-AURA-01',
  'PLENORA-SHOES-IMPULSO-01',
  'PLENORA-LAMP-HALO-01',
  'PLENORA-BOTTLE-BRISA-01',
]

describe('resolveProductImage', () => {
  it.each(demoSkus)('resolves artwork for %s', (sku) => {
    expect(resolveProductImage(sku)).toMatchObject({
      width: 900,
      height: 900,
    })
  })

  it('returns null for products without local artwork', () => {
    expect(resolveProductImage('EXTERNAL-PRODUCT')).toBeNull()
  })
})
