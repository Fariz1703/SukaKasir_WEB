import "./CheckOutItem.css"
import TrashIcon from "../../../assets/TrashIcon.svg"
import type {CartItem, Product} from "../types"
import { formatRupiah } from "../../../utils/FormatRupiah"

interface CheckOutItemPromps{
    cartItem:CartItem
    plusFunction:(product:Product)=>void
    minusFunction:(product:Product)=>void
    deleteFunction:(product:Product)=>void

}

function CheckOutItem({
    cartItem,
    plusFunction,
    minusFunction,
    deleteFunction
}:CheckOutItemPromps) {
    return (
        <div className="background check-out-item">
            <div className="row">
                <div>
                    {cartItem.product.name}
                </div>
                <div className="spacer"></div>
                <button onClick={()=>deleteFunction(cartItem.product)}>
                    <img src={TrashIcon} alt="" />
                </button>
            </div>
            <div className="padder"></div>
            <div className="row">
                <div className="type-mono type-body-sm">
                    {formatRupiah(cartItem.product.sell_price)}
                </div>
                <div className="spacer"></div>
                <div className="row button-item-row">
                    <button className="sub-button-item" onClick={()=>minusFunction(cartItem.product)}>-</button>
                    <div className="spacer"></div>
                    <div className="type-body-sm number">{cartItem.qty}</div>
                    <div className="spacer"></div>
                    <button className="add-button-item" onClick={()=>plusFunction(cartItem.product)}>+</button>
                </div>
                <div className="type-mono type-body-sm total">{formatRupiah(cartItem.product.sell_price*cartItem.qty)}</div>
            </div>
        </div>
    )
}

export default CheckOutItem