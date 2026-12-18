const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export const deliveryRows = [
    { label: "Monday", value: "12:00 AM-3:00 AM, 8:00 AM-3:00 AM" },
    { label: "Tuesday", value: "8:00 AM-3:00 AM" },
    { label: "Wednesday", value: "8:00 AM-3:00 AM" },
    { label: "Thursday", value: "8:00 AM-3:00 AM" },
    { label: "Friday", value: "8:00 AM-3:00 AM" },
    { label: "Saturday", value: "8:00 AM-3:00 AM" },
    { label: "Sunday", value: "8:00 AM-12:00 AM" },
    { label: "Estimated time until delivery", value: "20 min" },
]

export const openingRows = days.map((day) => ({ label: day, value: "8:00 AM-3:00 AM" }))

export const contact = {
    phone: "+934443-43",
    website: "http://mcdonalds.uk/",
}

export const branch = {
    name: "McDonald's",
    area: "South London",
    address: "Tooley St, London Bridge, London SE1 2TF, United Kingdom",
}