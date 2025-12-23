export function getProducts(productId) {

    let matchingItem;

    products.forEach((product) => {
        if (product.id === productId) {
            matchingItem = product;
        }
    });
    return matchingItem;
}

/*מערך של כל המוצרים - כל מוצר הוא אובייקט במערך ואם רוצים להוסיף מוצר לאתר מוסיפים אותו כאובייקט נוסף במערך */
export const products = [
    {
        id: 'p1',
        image: 'pics/iphone 17 pro.webp',
        name: 'iphone 17 pro',
        price: 101999,
    },
    {
        id: 'p2',
        image: 'pics/2 Slot Toaster - Black.jpg',
        name: '2 Slot Toaster - Black',
        price: 3499,
    },
    {
        id: 'p3',
        image: 'pics/Air pods pro 2.webp',
        name: 'Air pods pro 2 ',
        price: 9999,
    },
    {
        id: 'p4',
        image: 'pics/adidas Unisex Adult Samba Indoor Shoe.webp',
        name: 'adidas Unisex Adult Samba Indoor Shoe',
        price: 6099,
    },
    {
        id: 'p5',
        image: 'pics/Apple iPad mini (A17 Pro).webp',
        name: 'Apple iPad mini (A17 Pro)',
        price: 10020,
    },
    {
        id: 'p6',
        image: 'pics/3 in 1 Wireless Charging Station for Apple Device.webp',
        name: '3 in 1 Wireless Charging Station for Apple Device',
        price: 2050,
    },
    {
        id: 'p7',
        image: 'pics/apple watch 10.webp',
        name: 'apple watch 10',
        price: 12000,
    },
    {
        id: 'p8',
        image: 'pics/Womens Oversized Jeans Jacket.webp',
        name: 'Womens Oversized Jeans Jacket',
        price: 4090,
    },
    {
        id: 'p9',
        image: 'pics/Blackout Curtains Set 4-Pack - Beige.webp',
        name: 'Blackout Curtains Set 4-Pack - Beige',
        price: 3333,
    },
    {
        id: 'p10',
        image: 'pics/Apple MacBook Pro Late 2021 with Apple M1 Pro.webp',
        name: 'Apple MacBook Pro Late 2021 with Apple M1 Pro',
        price: 15099,
    },
    {
        id: 'p11',
        image: 'pics/Car Carplay Cable for iPhone.webp',
        name: 'Car Carplay Cable for iPhone',
        price: 1020,
    },
    {
        id: 'p12',
        image: 'pics/Mens Oversized Hoodies Pullover.webp',
        name: 'Mens Oversized Hoodies Pullover',
        price: 1599,
    },
    {
        id: 'p13',
        image: 'pics/NIKE Dri-Fit Classic Cushioned Crew Socks 6 PAIR.webp',
        name: 'NIKE Dri-Fit Classic Cushioned Crew Socks 6 PAIR',
        price: 3000,
    },
    {
        id: 'p14',
        image: 'pics/Pencil (USB-C).webp',
        name: 'Pencil (USB-C)',
        price: 4040,
    },
    {
        id: 'p15',
        image: 'pics/Project Cloud Leather Ankle Boots for Women.webp',
        name: 'Project Cloud Leather Ankle Boots for Women',
        price: 7099,
    },
    {
        id: 'p16',
        image: 'pics/Round Sunglasses.jpg',
        name: 'Round Sunglasses',
        price: 3500,
    },
    {
        id: 'p17',
        image: 'pics/6-Piece Nonstick, Carbon Steel Oven Bakeware Baking.webp',
        name: '6-Piece Nonstick, Carbon Steel Oven Bakeware Baking',
        price: 2799,
    },
    {
        id: 'p18',
        image: 'pics/Womens Graphic Hooded Sweatshirts Pullover.webp',
        name: 'pics/Womens Graphic Hooded Sweatshirts Pullover.webp',
        price: 1500,
    }
];
