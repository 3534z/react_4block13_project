import { useContext } from "react"
import { UserContext } from "./UserContext"
import { NavLink } from "react-router"
import '../styles/Profile.css'

function Profile() {
    const login = useContext(UserContext)

    return (
    <div className="profile-container">
        {login.image && <img src={login.image} className="profile-image"/>}
        {login.username && <p className="profile-username">{login.username}</p>}
        <NavLink to='/settings'>Edit Profile</NavLink>
    </div>
    )
}

export default Profile