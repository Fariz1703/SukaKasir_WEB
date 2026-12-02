import "./InfoWidget.css";

type Props = {
    title: string;
    content: React.ReactNode;
    icon: string;
    amount?: string;
    isGreen?: boolean;
}

function InfoWidget({ 
    title, 
    content, 
    icon, 
    amount, 
    isGreen 
}: Props) {
    return (
        <div className="container info-widget">
            <div className="row info-widget">
                <div>
                    <div className="type-body-sm info-widget">
                        {title}
                    </div>
                    {isGreen === undefined ?
                        <div className="type-display">
                            {content}
                        </div> :
                        isGreen ?
                            <div className="type-display info-widget-green">
                                {content}
                            </div> :
                            <div className="type-display info-widget-red">
                                {content}
                            </div>
                    }
                </div>
                <img src={icon} alt="" />
            </div>
            <div className="gap info-widget"></div>
            {amount && <div className="type-body-sm info-widget">
                {amount}
            </div>}
        </div>
    )
}

export default InfoWidget