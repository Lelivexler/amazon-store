/*כדי לשלב את ה-html עם ה-js צריך קודם כל לשמור את המידע של html ואז צריך לשלב את ה-html*/
/*נעשה מערך של כל המוצרים ואז נעבור בלולאה על קטע קוד של html וכל פעם נכניס מוצר אחר ע"פ הלולאה*/

import { cart } from './cart.js';
import { products } from './products_data.js';

let productsHTML = '';
products.forEach((product) => {
    productsHTML += `
        <div class="product-container">
            <div class="image-box">
                <img src="${product.image}" class="product-image">
            </div>
            <div class="product-name">
                <p>${product.name}</p>
            </div>
            <div class="product-price">
                <p class="price">$${(product.price / 100).toFixed(2)}</p>
            </div>
            <div class="product-quantity">
                <select class="quantity-button">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>
            <div class="product-buttons">
                <button class="add-product js-add-to-cart" data-product-id = "${product.id}">add to cart</button>
                <button class="like-button">
                    <svg class="heart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                        <path fill="white" stroke="black" stroke-width="1"
                            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </button>
            </div>
        </div>`
});
document.querySelector('.product-grid').innerHTML = productsHTML;

//בגלל שיש הרבה כפתורים של הוספה לעגלה עושים querySelectorAll
document.querySelectorAll('.js-add-to-cart')
    .forEach((button) => {
        button.addEventListener('click', () => {
            const productId = button.dataset.productId;

            let matchingItem;

            cart.forEach((item) => {
                if (item.productId === productId) {
                    matchingItem = item;
                }
            });

            if (matchingItem) {
                matchingItem.quantity += 1;
            } else {
                cart.push({
                    productId: productId,
                    quantity: 1
                });
            }
            let totalCartQuantity = 0;

            cart.forEach((item) => {
                totalCartQuantity += item.quantity;
            });
            document.querySelector('.js-cart-quantity').innerHTML = totalCartQuantity;

            console.log(cart);
        });
    });
