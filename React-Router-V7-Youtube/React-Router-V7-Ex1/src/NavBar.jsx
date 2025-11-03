import { Link } from "react-router"
import "./header.css"

function NavBar() {


   return (
      <div className="header">

         <div>
            <Link className="Link"><h2>Logo</h2></Link>
         </div>
         <div className="navbar">
            <ul >
               <li>
                  <Link to="/">Home</Link>
               </li>
               <li>
                  <Link to="/about">About</Link>
               </li>
               <li>
                  <Link to="/login">Login</Link>
               </li>
            </ul>
         </div>
      </div>
   )
}

export default NavBar;
