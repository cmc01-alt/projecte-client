export function filterProducts(search, category, products) {
    const searchText = search.trim();

    return products.filter(e => {
        return (
            (category == "-1" || e.category == category) &&
            e.name.toUpperCase().includes(searchText.toUpperCase())
        )
    })
}
