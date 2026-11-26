import "./CheckOutItem.css"
import TrashIcon from "../../../assets/TrashIcon.svg"

function CheckOutItem() {
    return (
        <div className="background check-out-item">
            <div className="row">
                <div>
                    Biskuit Roma Kelapa
                </div>
                <div className="spacer"></div>
                <img src={TrashIcon} alt="" />
            </div>
            <div className="padder"></div>
            <div className="row">
                <div className="type-mono type-body-sm">
                    Rp 9.000 / pcs
                </div>
                <div className="spacer"></div>
                <div className="row button-item-row">
                    <button className="sub-button-item">-</button>
                    <div className="spacer"></div>
                    <div className="type-body-sm number">3</div>
                    <div className="spacer"></div>
                    <button className="add-button-item">+</button>
                </div>
                <div className="type-mono type-body-sm total">Rp 90.000</div>
            </div>
        </div>
    )
}

export default CheckOutItem