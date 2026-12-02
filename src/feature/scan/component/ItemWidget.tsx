import "./ItemWidget.css"
import SellContainerIcon from "../../../assets/SellContainerIcon.svg"
import AppButton from "../../../component/AppButton"
import AddStock from "../../../assets/AddStockIcon.svg"
import type { Product, ModeKey } from "../types"
import { formatRupiah } from "../../../utils/FormatRupiah";


interface ItemWidgetProps {
    mode: ModeKey
    product: Product
    addItem:(product: Product) => void
}


function ItemWidget({ 
    mode, 
    product,
    addItem 
}: ItemWidgetProps) {
    return (
        <div className="container item-widget">
            <div className="product-card">
                <div className="stock-info type-label">
                    Stock: {product.stock}
                </div>
                <div className="type-body-sm">
                    SKU - {product.sku}
                </div>
                <div className="product-display">
                    <img src={product.image_url} alt="" />
                </div>
                <div className="type-body-sm type-product">
                    {product.category_name}
                </div>
                <div className="type-h3 product-name" title={product.name}>
                    {product.name}
                </div>
                <hr className="divider" />
                <div className="type-body-sm" style={{ textAlign: "end" }}>Harga Jual</div>
                <div className="type-h3 price" style={{ textAlign: "end" }}>
                    {formatRupiah(product.sell_price)}
                </div>
                <AppButton children={
                    <div className="row">
                        {mode === "sales" ? <><img src={SellContainerIcon} alt="" />
                            <div>+ Tambah</div></> : <><img src={AddStock} alt="" />
                            <div>+ Tambah Stock</div></>}
                    </div>}
                    onClick={() => addItem(product)}>
                </AppButton>
            </div>
        </div>
    )
}

export default ItemWidget