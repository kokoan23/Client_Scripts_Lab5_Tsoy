const productList = document.querySelector('#product-list');
const emptyMessage = document.querySelector('#empty-message');
const resultsCount = document.querySelector('#results-count');
const categorySelect = document.querySelector('#category');
const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
});

// Заполняем категории по данным, чтобы их не дублировать в разметке.
export function renderCategories(products) {
  const categories = [...new Set(products.map((product) => product.category))];
  categories.sort((a, b) => a.localeCompare(b, 'ru'));
  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categorySelect.append(option);
  });
}

export function renderProducts(products) {
  productList.replaceChildren();
  products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;

    const category = document.createElement('p');
    category.className = 'product-category';
    category.textContent = product.category;

    const price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = priceFormatter.format(product.price);

    card.append(name, category, price);
    productList.append(card);
  });

  resultsCount.textContent = `Найдено: ${products.length}`;
  emptyMessage.hidden = products.length > 0;
}
