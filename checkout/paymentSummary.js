import { cart } from "../amazon/cart.js";
import { getProducts } from "../amazon/products_data.js";
import { formatCurrancy } from "../utils/money.js";
import { getDeliveryOption } from './deliveryOptions.js';



export function renderPaymentSummary() {

    let sumProductsPrice = 0;
    let ShippingPrice = 0;
    let TotalQuantityOfProducts = 0;

    cart.forEach((item) => {
        const product = getProducts(item.productId);
        sumProductsPrice += product.price * item.quantity;

        const deliveryOption = getDeliveryOption(item.deliveryOptionsId);
        ShippingPrice += deliveryOption.deliveryPrice;

        TotalQuantityOfProducts += item.quantity;
    });


    const TotalBeforeTax = sumProductsPrice + ShippingPrice;
    const Tax = TotalBeforeTax * 0.1;
    const totalPriceOrder = TotalBeforeTax + Tax;



    const PaymentSummaryHTML = `
            <div class="payment-info">
                    <div class="summery-headline">order summery</div>
                    <div class="num-of-items">
                        <div>items(${TotalQuantityOfProducts})</div>
                        <div>$${formatCurrancy(sumProductsPrice)}</div>
                    </div>
                    <div class="shipping-cost">
                        <div>Shipping & handling:</div>
                        <div>$${formatCurrancy(ShippingPrice)}</div>
                    </div>
                    <div class="cost-before-tax">
                        <div>Total before tax:</div>
                        <div class="tax-price">$${formatCurrancy(TotalBeforeTax)}</div>
                    </div>
                    <div class="cost-after-tax">
                        <div>Estimated tax (10%):</div>
                        <div>$${formatCurrancy(Tax)}</div>
                    </div>
                    <div class="final-cost">
                        <div>Order total:</div>
                        <div>$${formatCurrancy(totalPriceOrder)}</div>
                    </div>
                </div>
                <div class="button-container">
                    <button class="payment-button">place your order</button>
                </div>
    
    `;
    document.querySelector('.js-payment-summary').innerHTML = PaymentSummaryHTML;

}
