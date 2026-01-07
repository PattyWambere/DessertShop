export type DessertId = string;
export type Currency = number;

export enum DessertCategory {
  Waffle = "Waffle",
  CremeBrulee = "Crème Brûlée",
  Macaron = "Macaron",
  Tiramisu = "Tiramisu",
  Baklava = "Baklava",
  Pie = "Pie",
  Cake = "Cake",
  Brownie = "Brownie",
  PannaCotta = "Panna Cotta",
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
