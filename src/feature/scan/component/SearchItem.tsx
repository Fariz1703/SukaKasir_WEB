import "./SearchItem.css";
import BarcodeIcon from "../../../assets/BarcodeIcon.svg";

const placeholder = "Ketik barcode atau cari nama barang";

function SearchItem() {
  return (
    <div className="search-item container">
      <div className="search-item-field type-body-sm">
        <img src={BarcodeIcon} alt="" />
        <input placeholder={placeholder} size={placeholder.length}/>
      </div>
    </div>
  );
}

export default SearchItem;