import "./baner.css"
import VerifyIcon from "../../../assets/VerifyIcon.svg"
import StatusBadge from "../../../component/StatusBadge"

function Baner(){
    return(
        <div className="banner-container box-shadow">
            <div className="padding">
                <div className="row">
                    <div>
                        <img src={VerifyIcon} alt="" />
                        <div className="padding"></div>
                        <div className="type-display">Nota #TRX 123123123</div>
                        <div className="padding micro"></div>
                        <StatusBadge
                        children={
                            <div>
                                • Lunas
                            </div>
                        }
                        ></StatusBadge>
                        <div className="padding micro"></div>
                        <div className="type-body">
                            Waktu Transaksi : 16 desember 2026, 14:12:12
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Baner