import { createContext } from "react"

 export const UserContext = createContext({
        username: 'Guest',
        isAuth: false,
        image: null as string | null,
        setIsAuth: function(_value: boolean):void {
        },
        setUsername: function(_value: string) {
        },
        setImage: function(_value: null | string) {

        }
      })
