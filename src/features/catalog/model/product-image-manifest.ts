import backpackNomada from '@/assets/catalog/products/backpack-nomada.webp'
import deskLampHalo from '@/assets/catalog/products/desk-lamp-halo.webp'
import headphonesAura from '@/assets/catalog/products/headphones-aura.webp'
import runningShoesImpulso from '@/assets/catalog/products/running-shoes-impulso.webp'
import thermalBottleBrisa from '@/assets/catalog/products/thermal-bottle-brisa.webp'

export interface ProductImage {
  src: string
  width: number
  height: number
}

const squareProductImage = (src: string): ProductImage => ({
  src,
  width: 900,
  height: 900,
})

const demoProductImages: Record<string, ProductImage> = {
  'PLENORA-BAG-NOMADA-01': squareProductImage(backpackNomada),
  'PLENORA-AUDIO-AURA-01': squareProductImage(headphonesAura),
  'PLENORA-SHOES-IMPULSO-01': squareProductImage(runningShoesImpulso),
  'PLENORA-LAMP-HALO-01': squareProductImage(deskLampHalo),
  'PLENORA-BOTTLE-BRISA-01': squareProductImage(thermalBottleBrisa),
}

export function resolveProductImage(sku: string): ProductImage | null {
  return demoProductImages[sku] ?? null
}
