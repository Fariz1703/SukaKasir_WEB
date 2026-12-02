import "./TotalWidget.css"
import { formatRupiah } from "../../../utils/FormatRupiah"

interface TotalWidgetPromps {
    totalItem: number
    totalPrice: number
}

function TotalWidget({
    totalItem,
    totalPrice
}: TotalWidgetPromps) {
    return (
        <div className="background total-widget">
            <div className="row">
                <div className="type-body">Total {totalItem} Item</div>
                <div className="spacer"></div>
                <div className="type-body-sm type-mono">{formatRupiah(totalPrice)}</div>
            </div>
            <div className="divider"></div>
            <div className="row grand-total-text">
                <div className="type-body-sm">Total Tagihan</div>
                <div className="spacer"></div>
                <div className="type-display grand-total">{formatRupiah(totalPrice)}</div>
            </div>
        </div>
    )
}

export default TotalWidget