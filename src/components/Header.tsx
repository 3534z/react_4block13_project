import { useContext } from "react";
import { UserContext } from "./UserContext";
import { NavLink } from "react-router";
import '../App.css'

function Header() {
    const login = useContext(UserContext)

    function LogOut() {
        localStorage.removeItem('token')
        login.setIsAuth(false)
        login.setUsername('')
    }

  return (
    <div className="header">
      <p className="nav-name">Realworld Blog</p>
      <div className="log-in">
        <NavLink to='/'>Home</NavLink>
        {login.isAuth ? <NavLink to='/profile'>{login.username}</NavLink>: 
            <>
            <NavLink to='/sign-in'>Sign-In</NavLink>
            <NavLink to='/sign-up'>Sign-Up</NavLink>
            </>}
            {login.isAuth && <button onClick={LogOut}>Log Out</button>}
            {login.isAuth && <NavLink to='/settings'>Settings</NavLink>}
      </div>
    </div>
  );
}

export default Header;
