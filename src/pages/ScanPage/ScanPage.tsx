import Header from "../../component/Header"
import Mode from "../../feature/scan/component/Mode"
import SearchItem from "../../feature/scan/component/SearchItem";
import ItemWidget from "../../feature/scan/component/ItemWidget";
import CheckOutWidget from "../../feature/scan/component/CheckOutWidget";
import "./ScanPage.css"
import { useState } from "react";
import type { ModeKey } from "../../feature/scan/types";
import { GetUnit } from "../../feature/scan/hooks/getUnitHook";
import { GetItem } from "../../feature/scan/hooks/getItemHook";
import { GetCategory } from "../../feature/scan/hooks/getCategoryhook";
import { useCart } from "../../feature/scan/hooks/cartItemHook";
import { useCreateSellTransaction } from "../../feature/scan/hooks/createSellTransactionHooks";
import { buildTransactionSellPayload } from "../../feature/scan/utils/buildTransactionsSellPayload"
import AddProductModal from "../../feature/scan/component/modal/AddProductModal";



function ScanPage() {
    const [addProduct, setAddProduct] = useState(false);
    const [mode, setMode] = useState<ModeKey>("sales");
    const { products, productLoading, productError, fetchProducts, clearItem } = GetItem()
    const { categories, categoryLoading, categoryError, fetchCategory, clearCategory } = GetCategory()
    const { units, unitLoading, unitError, fetchunit, clearUnit } = GetUnit()
    const {
        totalItem,
        totalPrice,
        paymentReceive,
        cart,
        addItem,
        deleteItem,
        plusItem,
        minusItem,
        addPaymentReceive,
        changePayment,
        exactPayment,
        clearcart
    } = useCart()


    const { submit, Transactionloading } = useCreateSellTransaction()



    async function handleCheckout() {
        try {
            const payload = buildTransactionSellPayload({
                cart_payload: cart,
                total_payment: totalPrice,
            })
            console.log(payload)
            await submit(payload)
            clearcart()
            clearItem()
            await fetchProducts()
            alert("Transaksi berhasil")
        } catch (e) {
            alert(e instanceof Error ? e.message : "Gagal")
        }
    }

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
                        <SearchItem
                            setOpen={setAddProduct}
                        ></SearchItem>
                        <div className="padding"></div>
                        {productLoading && <p>Memuat produk...</p>}
                        {productError && <p>Gagal: {productError.message}</p>}
                        <div className="product-grid">
                            {products.map((product) => (
                                <ItemWidget addItem={addItem} product={product} mode={mode}></ItemWidget>
                            ))}
                        </div>
                    </div>
                    <CheckOutWidget
                        transactionLoading={Transactionloading}
                        checkoutHandle={handleCheckout}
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
            <AddProductModal
                categoryLoading={categoryLoading}
                unitLoading={unitLoading}
                categories={categories}
                units={units}
                close={setAddProduct}
                open={addProduct}></AddProductModal>
        </div>
    )
}

export default ScanPage