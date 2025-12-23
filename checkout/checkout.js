import { cart, removeFromCart, updateDeliveryOption } from '../amazon/cart.js';
import { products } from '../amazon/products_data.js';
import { formatCurrancy } from '../utils/money.js';
import DayJS from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions } from './deliveryOptions.js';

function renderOrderSummary() {

    let cartHTML = '';

    cart.forEach((cartItem) => {
        const productId = cartItem.productId;

        let matchingItem;

        products.forEach((product) => {
            if (product.id === productId) {
                matchingItem = product;
            }


        });
        const deliveryOptionId = cartItem.deliveryOptionsId;

        let deliveryOption;
        deliveryOptions.forEach((option) => {
            if (option.id === deliveryOptionId) {
                deliveryOption = option;
            }
        });

        const today = DayJS();
        const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
        const dateString = deliveryDate.format('dddd, MMMM D');



        cartHTML += `
    <div class="product-container js-product-container${matchingItem.id}">
                    <div class="delivery-date">Delivery date: ${dateString}</div>
                    <div class="product-content">
                        <div class="image-box">
                            <img class="product-image" src="${matchingItem.image}">
                        </div>
                        <div class="product-info">
                            <div class="product-text">${matchingItem.name}</div>
                            <div class="product-text">$${formatCurrancy(matchingItem.price)}</div>
                            <div class="product-text">quantity: ${cartItem.quantity} 
                            <span class="update js-update">Update </span>
                            <span class="delete js-delete" data-product-id=${matchingItem.id}>Delete</span>
                            </div>
                        </div>
                        <div class="delivery-options"> 
                            <div class="delivery-option-title">Choose a delivery option:</div>
                            ${deliveryOptionsHTML(matchingItem, cartItem)}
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


    function deliveryOptionsHTML(matchingItem, cartItem) {
        let html = '';

        deliveryOptions.forEach((deliveryOption) => {
            const today = DayJS();
            const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
            const dateString = deliveryDate.format('dddd, MMMM D');

            const priceString =
                deliveryOption.deliveryPrice === 0
                    ? 'FREE'
                    : `$${formatCurrancy(deliveryOption.deliveryPrice)} -`;

            const isChecked =
                deliveryOption.id === cartItem.deliveryOptionsId;

            html += `
            <label class="delivery-option js-delivery-option"
            data-product-id="${matchingItem.id}"
            data-delivery-option-id="${deliveryOption.id}">
                <input
                type="radio"
                name="${matchingItem.id}"
                ${isChecked ? 'checked' : ''}
                />
                <div class="delivery-text">
                <div class="delivery-date-option">${dateString}</div>
                <div class="delivery-price">${priceString} Shipping</div>
                </div>
            </label>
    `;
        });

        return html;
    }
    // צריך להריץ אחרי שה־HTML של העגלה נוסף ל-DOM
    document.querySelectorAll('.js-delivery-option').forEach((element) => {
        element.addEventListener('click', () => {
            const { productId, deliveryOptionId } = element.dataset;

            // קריאה לפונקציה עם הערכים הנכונים
            updateDeliveryOption(productId, deliveryOptionId);
            renderOrderSummary();
        });
    });
}

renderOrderSummary();
