export type DessertId = string;
export type Currency = number;
export declare enum DessertCategory {
    Waffle = "Waffle",
    CremeBrulee = "Cr\u00E8me Br\u00FBl\u00E9e",
    Macaron = "Macaron",
    Tiramisu = "Tiramisu",
    Baklava = "Baklava",
    Pie = "Pie",
    Cake = "Cake",
    Brownie = "Brownie",
    PannaCotta = "Panna Cotta"
}
export interface Dessert {
    id: DessertId;
    name: string;
    category: DessertCategory;
    price: Currency;
    image: string;
    description: string;
    inStock: boolean;
}
//# sourceMappingURL=Dessert.d.ts.map