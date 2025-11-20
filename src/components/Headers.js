import { LOGO_URL } from "../utils/constant";
import {useState} from 'react'

const Header = () => {
const [name,setname] = useState('Login')
// Whenever the name is changed the whole componet is reloaded but only the name is upadted concept of recouncling 
// when ever the state is updated the whole componet is reloaded but only the state change is updated
  return (
    <div className="header">
      <div className="logo">
        <img
          className="logo_image"
          src={LOGO_URL}
        />
      </div>

      <div className="nav-items">
        <ul>
          
          <li>Home</li>
          <li>About us</li>
          <li>Contact us</li>
          <li>Cart</li>
          <button className='login-btn' onClick={()=>setname('Logout')} >{name}</button>
        </ul>
      </div>
    </div>
  );
};

export default Header