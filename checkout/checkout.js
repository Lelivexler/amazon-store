import { cart, removeFromCart } from '../amazon/cart.js';
import { products } from '../amazon/products_data.js';
import { formatCurrancy } from '../utils/money.js';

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
    <div class="product-container js-product-container${matchingItem.id}">
                    <div class="delivery-date">Delivery date: Tuesday, December 23</div>
                    <div class="product-content">
                        <div class="image-box">
                            <img class="product-image" src="${matchingItem.image}">
                        </div>
                        <div class="product-info">
                            <div class="product-text">${matchingItem.name}</div>
                            <div class="product-text">${formatCurrancy(matchingItem.price)}</div>
                            <div class="product-text">quantity: ${cartItem.quantity} 
                            <span class="update js-update">Update </span>
                            <span class="delete js-delete" data-product-id=${matchingItem.id}>Delete</span>
                            </div>
                        </div>
                        <div class="delivery-options">
                            <div class="delivery-option-title">Choose a delivery option:</div>
                            <label class="delivery-option">
                                <input type="radio" name="${matchingItem.id}" />
                                <div class="delivery-text">
                                    <div class="delivery-date-option">Monday, December 22</div>
                                    <div class="delivery-price">$9.99 - Shipping</div>
                                </div>
                            </label>
                            <label class="delivery-option">
                                <input type="radio" name="${matchingItem.id}" />
                                <div class="delivery-text">
                                    <div class="delivery-date-option">Monday, December 22</div>
                                    <div class="delivery-price">$9.99 - Shipping</div>
                                </div>
                            </label>
                            <label class="delivery-option">
                                <input type="radio" name="${matchingItem.id}" />
                                <div class="delivery-text">
                                    <div class="delivery-date-option">Monday, December 22</div>
                                    <div class="delivery-price">$9.99 - Shipping</div>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
    `;
});
document.querySelector('.js-cart').innerHTML = cartHTML;

document.querySelectorAll('.js-delete').forEach((item) => {
    item.addEventListener('click', () => {
        const productId = item.dataset.productId;
        removeFromCart(productId);

        const productInTheCart = document.querySelector(`.js-product-container${productId}`);
        productInTheCart.remove();
    });
});

