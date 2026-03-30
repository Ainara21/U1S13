const { resetProducts, getProducts, addProduct,removeProduct,getProduct,updateProduct } = require('./product');

beforeEach(() => {
  resetProducts();
});

test('deberia agregar un producto', () => {
  addProduct('Portatil', 1200);

  expect(getProducts()).toEqual([
    { id: 1, name: 'Portatil', price: 1200 }
  ]);
});
test('deberia incrementar el id en 1 cada vez que se añade un producto', () => {
  addProduct('Portatil', 1200);
  addProduct('Raton', 25);

  expect(getProducts()).toEqual([
    { id: 1, name: 'Portatil', price: 1200 },
    { id: 2, name: 'Raton', price: 25 }
  ]);
});


test('deberia lanzar un error si el nombre o el precio no estan definidos', () => {
  expect(() => addProduct(undefined, 1200)).toThrow();
  expect(() => addProduct('Portatil', undefined)).toThrow();
});
test('deberia lanzar un error si el producto ya existe', () => {
  addProduct('Portatil', 1200);

  expect(() => addProduct('Portatil', 1200)).toThrow();
});
test('deberia eliminar un producto', () => {
  addProduct('Portatil', 1200);

  removeProduct(1);

  expect(getProducts()).toEqual([]);
});
test('deberia lanzar un error si el producto no existe al eliminarlo', () => {
  expect(() => removeProduct(99)).toThrow();
});
test('deberia devolver un producto por su id', () => {
  addProduct('Portatil', 1200);

  expect(getProduct(1)).toEqual({
    id: 1,
    name: 'Portatil',
    price: 1200
  });
});
test('deberia lanzar un error si el producto no existe al obtenerlo', () => {
  expect(() => getProduct(99)).toThrow();
});

test('deberia actualizar un producto por su id', () => {
  addProduct('Portatil', 1200);

  updateProduct(1, 'Portatil Pro', 1500);

  expect(getProduct(1)).toEqual({
    id: 1,
    name: 'Portatil Pro',
    price: 1500
  });
});

test('deberia lanzar un error si el producto no existe al actualizarlo', () => {
  expect(() => updateProduct(99, 'Nuevo', 100)).toThrow();
});

test('deberia actualizar solo el precio si el nombre no esta definido', () => {
  addProduct('Portatil', 1200);

  updateProduct(1, undefined, 1500);

  expect(getProduct(1)).toEqual({
    id: 1,
    name: 'Portatil',
    price: 1500
  });
});

test('deberia actualizar solo el nombre si el precio no esta definido', () => {
  addProduct('Portatil', 1200);

  updateProduct(1, 'Portatil Pro', undefined);

  expect(getProduct(1)).toEqual({
    id: 1,
    name: 'Portatil Pro',
    price: 1200
  });
});
