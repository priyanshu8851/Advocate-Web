const assets = import.meta.glob('../assets/images/*.webp', {
  eager: true, query: '?url', import: 'default',
})
export function imageUrl(name) {
  return assets[`../assets/images/${name}.webp`]
}
