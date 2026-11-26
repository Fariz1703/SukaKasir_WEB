import "./TotalWidget.css"

function TotalWidget(){
    return(
        <div className="background total-widget">
            <div className="row">
                <div className="type-body">Total 6 Item</div>
                <div className="spacer"></div>
                <div className="type-body-sm type-mono">Rp 158.000</div>
            </div>
            <div className="divider"></div>
            <div className="row grand-total-text">
                <div className="type-body-sm">Total Tagihan</div>
                <div className="spacer"></div>
                <div className="type-display grand-total">Rp 125.000</div>
            </div>
        </div>
    )
}

export default TotalWidget