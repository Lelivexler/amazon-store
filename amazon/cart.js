//רשימת המוצרים שמוספים לסל
export const cart = [
    {
        productId: 'p2',
        quantity: 1
    },
    {
        productId: 'p2',
        quantity: 1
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