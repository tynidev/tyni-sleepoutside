import { setLocalStorage, getLocalStorage } from './utils.mjs';
import ProductData from './ProductData.mjs';

const dataSource = new ProductData('tents');

function addProductToCart(product) {
  const cartItems = getLocalStorage('so-cart') || []; // get cart array of items from local storage if null set to empty array
  cartItems.push(product);
  setLocalStorage('so-cart', cartItems);

  // Print to debug console all items in cart
  console.debug('Cart Items:');
  cartItems.forEach((item, index) => {
    console.debug(`${index + 1}. ${item.name} - $${item.price}`);
  });
}
// add to cart button event handler
async function addToCartHandler(e) {
  const product = await dataSource.findProductById(e.target.dataset.id);
  addProductToCart(product);
}

// add listener to Add to Cart button
document
  .getElementById('addToCart')
  .addEventListener('click', addToCartHandler);
