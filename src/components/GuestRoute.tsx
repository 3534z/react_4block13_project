import { useContext } from "react"
import { UserContext } from "./UserContext"
import { Navigate, Outlet } from "react-router"

function GuestRoute() {
    const login = useContext(UserContext)
    if (login.isAuth) {
        return <Navigate to='/' replace/>
    } else {
        return <Outlet />
    }
}

export default GuestRoute