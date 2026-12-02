import "./CheckOutWidget.css"
import CheckOutIcon from "../../../assets/CheckOutIcon.svg"
import RestockCartIcon from "../../../assets/RestockCartIcon.svg"
import CheckOutItem from "./CheckOutItem"
import TotalWidget from "./TotalWidget"
import AppButton from "../../../component/AppButton"
import SaveIcon from "../../../assets/SaveIcon.svg"
import DraftIcon from "../../../assets/DraftIcon.svg"
import ClearIcon from "../../../assets/ClearIcon.svg"
import Payment from "./PaymentWidget"
import type { ModeKey, CartItemList, Product } from "../types"
import  Spinner  from "../../../component/spinner"


interface CheckOutWidgetProps {

    cartItemList: CartItemList
    mode: ModeKey
    transactionLoading: boolean
    plusFunction: (product: Product) => void
    minusFunction: (product: Product) => void
    deleteFunction: (product: Product) => void
    totalItem: number
    totalPrice: number
    paymentReceive: number
    changePayment: (number: number) => number
    addPaymentReceive: (number: number) => void
    exactPayment: () => void
    checkoutHandle: () => Promise<void>
    

}

function CheckOutWidget({
    cartItemList,
    mode,
    plusFunction,
    minusFunction,
    deleteFunction,
    totalItem,
    totalPrice,
    paymentReceive,
    changePayment,
    exactPayment,
    addPaymentReceive,
    checkoutHandle,
    transactionLoading,
}: CheckOutWidgetProps) {



    return (
        <div className="container pos box-shadow">
            {mode === "sales" ? <>
                <div className="row">
                    <img src={CheckOutIcon} alt="" />
                    <div className="type-h3">
                        Keranjang Pos
                    </div>
                </div></> : <>
                <div className="row">
                    <img src={RestockCartIcon} alt="" />
                    <div className="type-h3">
                        Keranjang Restock
                    </div>
                </div>
            </>}
            <div className="mono type-body-sm">
                Nota : #12321312-3213213-4-1241
            </div>
            {
                mode === "sales" ? <>
                </> :
                    <>
                        <div className="padding small"></div>
                        <div>
                            <div className="search-item-field type-body-sm">

                                <input placeholder="Pemasok" />
                            </div>
                        </div></>
            }
            <div className="padder"></div>
            {cartItemList.map((CartItem) =>
                <CheckOutItem
                    deleteFunction={deleteFunction}
                    plusFunction={plusFunction}
                    minusFunction={minusFunction}
                    cartItem={CartItem}></CheckOutItem>
            )}
            <div className="padder"></div>
            <TotalWidget
                totalItem={totalItem}
                totalPrice={totalPrice}
            ></TotalWidget>
            <div className="padding small"></div>
            {mode === "sales" ? <><Payment
                paymentReceive={paymentReceive}
                changePayment={changePayment}
                exactPayment={exactPayment}
                addPaymentReceive={addPaymentReceive}
            ></Payment></> : <></>}
            <div className="padding small"></div>
            <AppButton
                disable={transactionLoading}
                children={transactionLoading ?
                    <Spinner></Spinner> : <div className="row">
                        <img src={SaveIcon} alt="" />
                        <div>Simpan</div>
                    </div>
                }
                onClick={checkoutHandle}>
            </AppButton>
            <div className="padding small"></div>
            <div className="row" style={{ alignItems: "space-between", width: "100%" }}>
                <AppButton
                    children={
                        <div className="row">
                            <img src={DraftIcon} alt="" />
                            <div>Draft</div>
                        </div>
                    }
                    onClick={() => console.log("Tombol diklik")}
                    app="info"
                >
                </AppButton>
                <AppButton
                    children={
                        <div className="row">
                            <img src={ClearIcon} alt="" />
                            <div>Kosongkan</div>
                        </div>
                    }
                    onClick={() => console.log("Tombol diklik")}
                    app="critical"
                >

                </AppButton>
            </div>
        </div>
    )
}

export default CheckOutWidget