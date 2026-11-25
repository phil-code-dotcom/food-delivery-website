
export default function Button({ variant = "noBg", value, icon, ...rest }) {
    const styles = {
        noBg: "font-medium text-lg",
        orangeBg: "py-2 px-6 rounded-full bg-brand text-white text-lg font-medium",
        wideOrange: "py-3 px-12 rounded-full bg-brand text-white text-lg font-medium",
        withPic: "p-3 flex items-center gap-1 bg-ink text-white font-medium text-lg rounded-full",
    }

    return (
        <button className={styles[variant]} {...rest}>
            {icon && <img src={icon} alt="" className="w-[30px]" />}
            {value}
        </button>
    )
}