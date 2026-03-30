let products = [];
let id = 0;

function resetProducts() {
  products = [];
  id = 0;
}

function getProducts() {
  return products;
}

function addProduct(name, price) {
  if (name === undefined || price === undefined) {
    throw new Error('El nombre y el precio son obligatorios');
  }
 const existingProduct = products.find((product) => product.name === name);

  if (existingProduct) {
    throw new Error('El producto ya existe');
  }
  id += 1;
  products.push({
    id,
    name,
    price
  });
}
function removeProduct(productId) {
  const existingProduct = products.find((product) => product.id === productId);

  if (!existingProduct) {
    throw new Error('El producto no existe');
  }

  products = products.filter((product) => product.id !== productId);
}

function getProduct(productId) {
  const product = products.find((product) => product.id === productId);

  if (!product) {
    throw new Error('El producto no existe');
  }

  return product;
}
function updateProduct(productId, name, price) {
  const product = products.find((product) => product.id === productId);

  if (!product) {
    throw new Error('El producto no existe');
  }

  if (name !== undefined) {
    product.name = name;
  }

  if (price !== undefined) {
    product.price = price;
  }
}






module.exports = {
  resetProducts,
  getProducts,
  addProduct,
  removeProduct,
  getProduct,
  updateProduct
};

