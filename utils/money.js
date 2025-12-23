export function formatCurrancy(priceInCents) {
    return (Math.round(priceInCents) / 100).toFixed(2);
}