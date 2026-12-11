import { useContext } from "react"
import { UserContext } from "./UserContext"
import { Navigate, Outlet } from "react-router"

function ProtectRoute() {
    const login = useContext(UserContext)

    if (!login.isAuth) {
        return <Navigate to='/sign-in' replace/>
    } else {
        return <Outlet/>
    }
}

export default ProtectRoute