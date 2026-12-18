import avatar from "../assets/reviewer.svg"

const base = {
    name: "St Glx",
    area: "South London",
    date: "24th September, 2023",
    rating: 5,
    avatar,
    text: "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
}

export const reviews = [
    { id: 1, ...base },
    { id: 2, ...base },
    { id: 3, ...base },
    { id: 4, ...base },
    { id: 5, ...base },
]