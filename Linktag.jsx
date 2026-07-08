import {Link} from "react-router-dom"
function Linktag(){
    return(
        <div>
          <Link to="/counter" style={{color:"Green"}}>Counter</Link>
        </div>
    )
}

export default Linktag;