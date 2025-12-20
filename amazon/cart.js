//רשימת המוצרים שמוספים לסל
export let cart = [
    {
        productId: 'p2',
        quantity: 1
    },
    {
        productId: 'p4',
        quantity: 2
    }
];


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
            quantity: 1
        });
    }
}

export function removeFromCart(productId) {
    const newCart = [];

    cart.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
            newCart.push(cartItem);
        }
    });

    cart = newCart;
}