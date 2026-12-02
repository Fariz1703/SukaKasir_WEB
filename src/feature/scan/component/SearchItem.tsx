import "./SearchItem.css";
import BarcodeIcon from "../../../assets/BarcodeIcon.svg";
import AppButton from "../../../component/AppButton";
import PlusIcon from "../../../assets/plus.svg?react"
import type { Dispatch, SetStateAction } from "react";


const placeholder = "Ketik barcode atau cari nama barang";

type SearchItemPromps = {
  setOpen: Dispatch<SetStateAction<boolean>>
}

function SearchItem({
  setOpen
}: SearchItemPromps) {
  return (
    <div className="search-item container row" >
      <div className="search-item-field type-body-sm" style={{ flex: 1 }}>
        <img src={BarcodeIcon} alt="" />
        <input placeholder={placeholder} size={placeholder.length} />
      </div>
      <div className="add-action box-shadow" >
        <AppButton
          onClick={() => { setOpen(true) }}
          children={
            <PlusIcon style={{ color: "white" }}></PlusIcon>
          }></AppButton>
      </div>
    </div>
  );
}

export default SearchItem;