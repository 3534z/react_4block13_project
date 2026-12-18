import { createContext } from "react"

interface UserContextType {
    username: string;
    isAuth: boolean;
    image: string | null;
    setIsAuth: (value: boolean) => void;
    setUsername: (value: string) => void;
    setImage: (value: string | null) => void;
}

 export const UserContext = createContext<UserContextType>({
        username: 'Guest',
        isAuth: false,
        image: null as string | null,
        setIsAuth: function() {
        },
        setUsername: function() {
        },
        setImage: function() {

        }
      })
