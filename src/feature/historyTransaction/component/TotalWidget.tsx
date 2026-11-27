import "./TotalWidget.css"

function TotalWidget() {
    return (
        <div className="box-shadow total-widget-container">
            <div className="padding">
                <div className="row">
                    <div className="type-body-sm">
                        Sub Total Penjualanan
                    </div>
                    <div className="spacer"></div>
                    <div className="type-mono">
                        Rp. 10.000
                    </div>
                </div>
                <div className="divider"></div>

                <div className="row">
                    <div className="type-h1">
                        Grand Total
                    </div>
                    <div className="spacer"></div>
                    <div className="type-h1 type-mono" style={{ color: "var(--color-primary)" }}>
                        Rp 10.000
                    </div>
                </div>
                <div className="divider"></div>
                <div className="row">
                    <div>Bayar</div>
                    <div className="spacer"></div>
                    <div className="type-mono">RP 10.000</div>
                </div>
                <div className="row">
                    <div>Kembalian</div>
                    <div className="spacer"></div>
                    <div className="type-mono">RP 10.000</div>
                </div>
            </div>
        </div>
    )
}

export default TotalWidget