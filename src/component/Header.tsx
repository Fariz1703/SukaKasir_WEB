import CalendarChip from "./CalendarChip";
import "./Header.css"

function Header() {
    return <div className="topbox">
        <div className="row">
            <p className="type-div">SukaKasir</p>
            <CalendarChip />
        </div>
    </div>
}

export default Header