//רשימת המוצרים שמוספים לסל
export let cart = JSON.parse(localStorage.getItem('cart'));

if (!cart) {
    cart =

        [
            {
                productId: 'p2',
                quantity: 1,
                deliveryOptionsId: '1'
            },
            {
                productId: 'p4',
                quantity: 2,
                deliveryOptionsId: '2'
            }
        ];

}

function saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId) {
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
            quantity: 1,
            deliveryOptionsId: '1'
        });
    }

    saveToStorage();
}

export function removeFromCart(productId) {
    const newCart = [];

    cart.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
            newCart.push(cartItem);
        }
    });

    cart = newCart;

    saveToStorage();
}

//פונקציה שמעדכנת את זמני המשלוח כאשר לוחצים על איזה סוג משלוח רוצים ומציגה מתי יגיע המשלוח בראש הקופסא של המוצר
export function updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;

    cart.forEach((item) => {
        if (item.productId === productId) {
            matchingItem = item;
        }
    });

    matchingItem.deliveryOptionsId = deliveryOptionId;
    saveToStorage();
}