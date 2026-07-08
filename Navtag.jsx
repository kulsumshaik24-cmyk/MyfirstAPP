import {NavLink} from "react-router-dom";
function Navtag(){
    return (
    <div>
        <NavLink to="/linktag"  style={{color:"purple",
        backgroundColor:"AccentColorText",
         textDecoration:"none",
         padding:"10px",
        borderRadius:"5px"}}>click me</NavLink>
        

    </div>)
}
export default Navtag;