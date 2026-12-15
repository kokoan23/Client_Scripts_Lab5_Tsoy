import { products } from './data.js';
import { renderCategories, renderProducts } from './ui.js';

const searchInput = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const sortSelect = document.querySelector('#sort');

function updateCatalog() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  const category = categorySelect.value;
  const direction = sortSelect.value === 'desc' ? -1 : 1;

  const visibleProducts = products
    .filter((product) => product.name.toLocaleLowerCase('ru').includes(query))
    .filter((product) => category === 'all' || product.category === category)
    .sort((a, b) => direction * (a.price - b.price));

  renderProducts(visibleProducts);
}

renderCategories(products);
searchInput.addEventListener('input', updateCatalog);
categorySelect.addEventListener('change', updateCatalog);
sortSelect.addEventListener('change', updateCatalog);
updateCatalog();
