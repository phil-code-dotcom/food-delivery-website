import pizza from "../assets/pizza.svg"

const farmHouse = {
    name: "Farm House Xtreme Pizza",
    spice: 2,
    image: pizza,
    description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    sizes: [
        { label: "Small", price: 21.9 },
        { label: "Medium", price: 25.9 },
        { label: "Large", price: 27.9 },
        { label: "XL Large with Sauces", price: 32.9 },
    ],
}

export const pizzas = [
    { id: 1, ...farmHouse, favourite: false },
    { id: 2, ...farmHouse, favourite: true },
    { id: 3, ...farmHouse, favourite: true },
]