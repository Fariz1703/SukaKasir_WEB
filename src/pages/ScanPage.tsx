import Header from "../component/Header"
import Mode from "../feature/scan/component/Mode"
import SearchItem from "../feature/scan/component/SearchItem";
import ItemWidget from "../feature/scan/component/ItemWidget";
import CheckOutWidget from "../feature/scan/component/CheckOutWidget";
import "./ScanPage.css"
import { useState } from "react";
import type { ModeKey } from "../feature/scan/types";
import { GetItem } from "../feature/scan/hooks/getItemHook";
import { useCart } from "../feature/scan/hooks/cartItemHook";



function ScanPage() {
    const [mode, setMode] = useState<ModeKey>("sales");
    const { products, loading, error } = GetItem()
    const { cart, addItem, deleteItem, plusItem, minusItem, totalItem, totalPrice ,paymentReceive, addPaymentReceive,changePayment,exactPayment} = useCart()

    return (
        <div className="background scan-page">
            <Header></Header>
            <div className="padding">
                <Mode
                    value={mode}
                    onChange={setMode}>
                </Mode>
                <div className="row scan-page">
                    <div className="scan-products">
                        <SearchItem></SearchItem>
                        <div className="padding"></div>
                        {loading && <p>Memuat produk...</p>}
                        {error && <p>Gagal: {error.message}</p>}
                        <div className="product-grid">
                            {products.map((product) => (
                                <ItemWidget addItem={addItem} product={product} mode={mode}></ItemWidget>
                            ))}
                        </div>.
                    </div>
                    <CheckOutWidget
                    exactPayment={exactPayment}
                        totalItem={totalItem}
                        paymentReceive={paymentReceive}
                        changePayment={changePayment}
                        addPaymentReceive={addPaymentReceive}
                        totalPrice={totalPrice}
                        plusFunction={plusItem}
                        minusFunction={minusItem}
                        deleteFunction={deleteItem}
                        cartItemList={cart}
                        mode={mode}></CheckOutWidget>
                </div>
            </div>
        </div>
    )
}

export default ScanPage