export function finalPrice(product) {
    return product.price * (1 - product.discount);
}

export function sortProducts(order, filteredProducts) {
    let newList = [];
    if (order == "P") newList = [...filteredProducts].sort((a, b) => finalPrice(a) - finalPrice(b))
    else if (order == "D") newList = [...filteredProducts].sort((a, b) => b.discount - a.discount)
    else {
        return filteredProducts;
    }
    return newList;
}
