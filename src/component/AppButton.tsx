import "./AppButton.css"

function AppButon({ children, onClick = () => {}, app = "primary" ,type="type-button-lg"}){
    const classname =`appButton appButton--${app} ${type}`; 

    return(
        <button className={classname} type="button" onClick={onClick}>
            {children}
        </button>
    )
}
export default AppButon