import LeftCom from "./leftPart";
import MainCom from "./mainPart";
import RightCom from "./rightPart";
import DesignTop from "./designTop";

export default function Builder(){
    return(
        <div>
            <DesignTop />
            <LeftCom />
            <MainCom />
            <RightCom />
        </div>
    )
}