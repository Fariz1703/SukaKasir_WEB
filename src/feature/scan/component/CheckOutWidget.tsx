import "./CheckOutWidget.css"
import CheckOutIcon from "../../../assets/CheckOutIcon.svg"
import CheckOutItem from "./CheckOutItem"
import TotalWidget from "./TotalWidget"

function CheckOutWidget(){
    return(
        <div className="container pos box-shadow">
            <div className="row">
                <img src={CheckOutIcon} alt="" />
                <div className="type-h3">
                    Keranjang Pos
                </div>
            </div>
            <div className="mono type-body-sm">
                Nota : #12321312-3213213-4-1241
            </div>
            <div className="padder"></div>
            <CheckOutItem></CheckOutItem>
            <div className="padder"></div>
            <TotalWidget></TotalWidget>
        </div>
    )
}

export default CheckOutWidget