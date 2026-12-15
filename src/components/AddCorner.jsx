import { Plus } from "lucide-react"

export default function AddCorner({ title }) {
    return (
        <div className="absolute bottom-0 right-0 flex h-[70px] w-[77px] items-center justify-center rounded-tl-[45px] bg-white">
            <button
                type="button"
                aria-label={`Add ${title} to basket`}
                className="grid place-items-center rounded-full bg-ink p-2 text-white"
            >
                <Plus size={20} />
            </button>
        </div>
    )
}