import { useContext, useEffect} from "react"
import { useForm } from "react-hook-form"
import { UserContext } from "./UserContext"
import { useNavigate } from "react-router"

interface Data {
    username: string
    email: string
    password?: string
    image: string
}

function Settings() {
    const {register, handleSubmit, formState: {errors}, reset, setError} = useForm<Data>()
    const login = useContext(UserContext)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (token) {
            fetch('https://realworld.habsida.net/api/user', {
                method: 'GET',
                headers: {
                    'Authorization': `Token ${token}`
                }
            })
            .then((response) => {
                if (!response.ok) {
                    throw new Error('ошибка')
                }
                return response.json()
            })
            .then((data) => {
                reset({
                    username: data.user.username,
                    email: data.user.email,
                    image: data.user.image,
                    password: ''
                })
            })
            .catch((error) => {
                console.log(error)
            })
        }
    },[reset])

    function submitForm(data: Data) {
        const token = localStorage.getItem('token')

        const info: Data = {
            username: data.username,
            email: data.email,
            image: data.image
        }

        if (data.password) {
            info.password = data.password
        }

        if (token) {
            fetch('https://realworld.habsida.net/api/user', {
            method: 'PUT',
            headers: {
                'Authorization': `Token ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'user': info
            })
        })
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            if (data.errors) {
                if (data.errors.username) {
                    setError('username', {
                        type: 'server',
                        message: data.errors.username[0]
                    })
                }
                if (data.errors.email) {
                    setError('email', {
                        type: 'server',
                        message: data.errors.email[0]
                    })
                }
                if (data.errors.password) {
                    setError('password', {
                        type: 'server',
                        message: data.errors.password[0]
                    })
                }
            } else if (data.user) {
                login.setUsername(data.user.username)
                localStorage.setItem('token', data.user.token)
                navigate('/')
            }
        })
        .catch((error) => console.log(error))
        }
    }
    return (
        <form onSubmit={handleSubmit(submitForm)}>
            <label>
                Username:
                <input type="text" 
                {...register('username', {
                    required: true
                })}/>
            </label>

            <label>
                Email:
                <input type="email" 
                {...register('email', {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
                })}/>
            </label>

            <label>
                New password:
                <input type="password" 
                {...register('password', {
                    minLength:{
                        value: 6,
                        message: 'Пароль должен содержать минимум 6 символов'
                    },
                    maxLength: 40
                })}/>
            </label>
                {errors.password && <p>{errors.password.message}</p>}


            <label>
                Image:
                <input type="url" 
                {...register('image', {
                    pattern: /^https?:\/\/[^\s]+$/i
                })}/>
            </label>
            {errors.image && <p>{errors.image.message}</p>}

            <button>Save</button>
        </form>
    )
}

export default Settings