import PartnerCard from "./PartnerCard.jsx"
import chef from "../assets/chef.svg"
import rider from "../assets/rider.svg"

const partners = [
    { id: 1, image: chef, tab: "Earn more with lower fees", label: "Signup as a business", title: "Partner with us" },
    { id: 2, image: rider, tab: "Avail exclusive perks", label: "Signup as a rider", title: "Ride with us" },
]

export default function Partners() {
    return (
        <section className="grid grid-cols-1 gap-4 py-12 lg:grid-cols-2">
            {partners.map((partner) => (
                <PartnerCard
                    key={partner.id}
                    image={partner.image}
                    tab={partner.tab}
                    label={partner.label}
                    title={partner.title}
                />
            ))}
        </section>
    )
}