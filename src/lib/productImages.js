export const categoryImage = {
  broilers: '/images/products/broilers.jpg',
  layers: '/images/products/layers.jpg',
  'day-old-chicks': '/images/products/chicks.jpg',
  'live-chicken': '/images/products/chicken.jpg',
  turkey: '/images/products/turkey.jpg',
  'live-catfish': '/images/products/catfish.jpg',
  fingerlings: '/images/products/fingerlings.jpg',
  puppies: '/images/products/puppies.jpg',
  dogs: '/images/products/dogs.jpg',
  eggs: '/images/products/eggs.jpg',
  poultry: '/images/products/broilers.jpg',
  turkeys: '/images/products/turkey.jpg',
  fish: '/images/products/catfish.jpg',
  livestock: '/images/products/livestock.jpg',
  feed: '/images/products/feed.jpg',
  produce: '/images/products/produce.jpg',
  pets: '/images/products/pets.jpg',
  default: '/images/products/default.jpg',
}

export const speciesImage = {
  broiler: '/images/products/broilers.jpg',
  layer: '/images/products/layers.jpg',
  cockerel: '/images/products/chicken.jpg',
  turkey: '/images/products/turkey.jpg',
  duck: '/images/products/chicks.jpg',
  goose: '/images/products/chicks.jpg',
  quail: '/images/products/chicks.jpg',
  catfish: '/images/products/catfish.jpg',
  goat: '/images/products/livestock.jpg',
  sheep: '/images/products/livestock.jpg',
  pig: '/images/products/livestock.jpg',
  rabbit: '/images/products/livestock.jpg',
  dog: '/images/products/dogs.jpg',
  default: '/images/products/default.jpg',
}

export const productImage = (product) =>
  product?.image || categoryImage[product?.category] || categoryImage[product?.categoryId] || categoryImage.default

export const batchImage = (batch) => speciesImage[batch?.species] || categoryImage.default