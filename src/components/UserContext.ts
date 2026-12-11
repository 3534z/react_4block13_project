import { createContext } from "react"

 export const UserContext = createContext({
        username: 'Guest',
        isAuth: false,
        image: null as string | null,
        setIsAuth: function(value: boolean):void {
        },
        setUsername: function(value: string) {
        },
        setImage: function(value: null | string) {

        }
      })
