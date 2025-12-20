import { cart } from '../amazon/cart.js';
import { products } from '../amazon/products_data.js';

let cartHTML = '';

cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingItem;

    products.forEach((product) => {
        if (product.id === productId) {
            matchingItem = product;
        }


    });
    cartHTML += `
    <div class="product-container">
                    <div class="delivery-date">Delivery date: Tuesday, December 23</div>
                    <div class="product-content">
                        <div class="image-box">
                            <img class="product-image" src="${matchingItem.image}">
                        </div>
                        <div class="product-info">
                            <p class="product-text">${matchingItem.name}
                                <br>
                                ${(matchingItem.price / 100)}
                                <br>
                                ${cartItem.quantity}
                            </p>
                        </div>
                        <div class="delivery-option">
                            <p class="delivery-option-text">Choose a delivery option:</p>
                        </div>
                    </div>
                </div>
    `;
});
document.querySelector('.js-cart').innerHTML = cartHTML;