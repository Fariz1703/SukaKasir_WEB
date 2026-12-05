import "./PaymentWidget.css"
import AppButton from "../../../component/AppButton"
import { formatRupiah } from "../../../utils/FormatRupiah";

interface PaymentPromps {
    paymentReceive: number
    exactPayment: () => void
    changePayment: (number: number) => number
    addPaymentReceive: (number: number) => void
}


function Payment({ 
    paymentReceive, 
    changePayment, 
    addPaymentReceive, 
    exactPayment 
}: PaymentPromps) {
    return (
        <div className="background payment">
            <div className="type-body-sm">
                Pembayaran
            </div>
            <div className="padding micro"></div>
            <div className="row">
                <AppButton
                    children={"+ 1.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(1000)}></AppButton>
                <AppButton
                    children={"+ 2.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(2000)}></AppButton>
                <AppButton
                    children={"+ 5.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(5000)}></AppButton>
            </div>
            <div className="padding micro"></div>
            <div className="row">
                <AppButton
                    children={"+ 10.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(10000)}></AppButton>
                <AppButton
                    children={"+ 20.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(20000)}></AppButton>
                <AppButton
                    children={"+ 50.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(50000)}></AppButton>
            </div>
            <div className="padding micro"></div>
            <div className="row">
                <AppButton
                    children={"+ 100.000"} app="neutral" type="type-mono" onClick={() => addPaymentReceive(100000)}></AppButton>
                <AppButton
                    children={"Uang Pas"} app="neutral" type="type-mono" onClick={() => exactPayment()}></AppButton>
            </div>
            <div className="padding micro"></div>
            <div className="row">
                <AppButton
                    children={"- 1.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(-1000)}></AppButton>
                <AppButton
                    children={"- 2.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(-2000)}></AppButton>
                <AppButton
                    children={"- 5.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(-5000)}></AppButton>
            </div>
            <div className="padding micro"></div>
            <div className="row">
                <AppButton
                    children={"- 10.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(-10000)}></AppButton>
                <AppButton
                    children={"- 20.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(-20000)}></AppButton>
                <AppButton
                    children={"- 50.000"} app="neutral" type="type-mono boxShadow" onClick={() => addPaymentReceive(-50000)}></AppButton>
            </div>
            <div className="padding micro"></div>
            <div className="row">
                <AppButton
                    children={"- 100.000"} app="neutral" type="type-mono" onClick={() => addPaymentReceive(-100000)}></AppButton>
            </div>

            <div className="padding small"></div>
            <div className="type-body-sm">Nominal Diterima</div>
            <div className="type-body type-mono total-amount">
                {formatRupiah(changePayment(paymentReceive))}
            </div>

            <div className="padding small">
            </div>
            <div className="row">
                <div className="type-body change">
                    Kembalian
                </div>
                <div className="spacer"></div>
                <div className="type-body type-mono">
                    {formatRupiah(changePayment(paymentReceive))}
                </div>
            </div>
        </div>
    )
}

export default Payment