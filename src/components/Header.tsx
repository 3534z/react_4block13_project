import { useContext } from "react";
import { UserContext } from "./UserContext";
import { NavLink } from "react-router";
import '../styles/Header.css'

function Header() {
    const login = useContext(UserContext)

  return (
    <div className="header-container">
        <div className="header">
      <p className="nav-name">Realworld Blog</p>
      <div className="log-in">
        <NavLink to='/'>Home</NavLink>
        {login.isAuth && <NavLink to='/new-article'>New Post</NavLink>}
        {login.isAuth && login.image && <img src={login.image} className="header-image" /> }
        {login.isAuth ? <NavLink to='/profile'>{login.username}</NavLink>: 
            <>
            <NavLink to='/sign-in'>Sign-In</NavLink>
            <NavLink to='/sign-up'>Sign-Up</NavLink>
            </>}
            {login.isAuth && <NavLink to='/settings'>Settings</NavLink>}
      </div>
    </div>
    </div>
  );
}

export default Header;
