import "./ItemWidget.css"
import SellContainerIcon from "../../../assets/SellContainerIcon.svg"

function ItemWidget() {
    return (
        <div className="container item-widget">
            <div className="product-card">
                <div className="stock-info type-label">
                    Stock: 28 pcs
                </div>
                <div className="type-body-sm">
                    SKU - 8991001
                </div>
                <div className="product-display">
                </div>
                <div className="type-body-sm type-product">
                    Tipe Product
                </div>
                <div className="type-h3 product-name" title="Biskuit Roma Kelapa 120 mlalsdanjsfkafijsaifk">
                    Biskuit Roma Kelapa 120 mlalsd anjsfkafijsaifk
                </div>
                <hr className="divider" />
                <div className="type-body-sm">Harga Jual</div>
                <div className="type-h3 price">
                    Rp 10.000
                </div>
                <button>
                    <div className="row add-button">
                        <img src={SellContainerIcon} alt="" />
                        <div>Tambah</div>
                    </div>
                </button>
            </div>
        </div>
    )
}

export default ItemWidget