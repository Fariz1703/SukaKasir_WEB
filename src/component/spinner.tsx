import "./spinner.css"

type SpinnerProps = {
    size?: number
}
function Spinner({ size = 16 }: SpinnerProps) {
    return (
        <div
            className="spinner"
            style={{ width: size, height: size }}
            role="status"
            aria-label="Memuat"
        />
    )
}

export default Spinner

