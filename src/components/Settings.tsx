import { useContext, useEffect } from "react"
import { useForm } from "react-hook-form"
import { UserContext } from "./UserContext"
import { useNavigate } from "react-router"
import '../styles/Forms.css'

interface Data {
    username: string
    email: string
    bio: string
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
                    bio: data.user.bio ?? '',
                    image: data.user.image ?? '',
                    password: ''
                })
            })
            .catch(() => {
                setError('root', {
                    type: 'server',
                    message: 'Failed to save changes. Try again'
                })
            })
        }
    }, [reset, setError])

    function submitForm(data: Data) {
        const token = localStorage.getItem('token')

        const info: Data = {
            username: data.username,
            email: data.email,
            bio: data.bio,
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
                login.setImage(data.user.image)
                navigate('/')
            }
        })
        .catch(() => {
            setError('root', {
                type: 'server',
                message: 'Failed to save changes. Try again'
            })
        })
        }
    }

    function LogOut() {
        localStorage.removeItem('token')
        login.setIsAuth(false)
        login.setUsername('')
        login.setImage(null)
    }

    return (
        <div className="form-container">

            <div className="form-header">
                <h1>Settings</h1>
            </div>

            <form onSubmit={handleSubmit(submitForm)} className="form-content">
            <label className="form-field">
                <input type="text" 
                placeholder="Username"
                {...register('username', {
                    required: 'Введите имя пользователя',
                    minLength: {
                        value: 3,
                        message: 'Имя пользователя должно содержать минимум 3 символа'
                    },
                    maxLength: {
                        value: 20,
                        message: 'Имя пользователя должно содержать максимум 20 символов'
                    }
                })} className="form-input"/>
            </label>
            {errors.username && <p className="form-error">{errors.username?.message}</p>}

            <label className="form-field">
                <input type="email" 
                placeholder="Email address"
                {...register('email', {
                    required: 'Введите email',
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Введите корректный email'
                    } 
                })} className="form-input"/>
            </label>
            {errors.email && <p className="form-error">{errors.email.message}</p>}

            <label className="form-field">
                <textarea rows={4} cols={40} placeholder="Введите био"
                {...register('bio')}
                 className="form-textarea" ></textarea>
            </label>
            {errors.bio && <p className="form-error">{errors.bio.message}</p>}

            <label className="form-field">
                <input type="password" 
                placeholder="New Password"
                {...register('password', {
                    minLength:{
                        value: 6,
                        message: 'Пароль должен содержать минимум 6 символов'
                    },
                    maxLength: {
                        value: 40,
                        message: 'Пароль должен содержать максимум 40 символов'
                    }
                })} className="form-input"/>
            </label>
                {errors.password && <p className="form-error">{errors.password.message}</p>}


            <label className="form-field">
                <input type="url" 
                placeholder="URL of profile picture"
                {...register('image', {
                    pattern: {
                        value: /^https?:\/\/[^\s]+$/i,
                        message: 'Введите корректный URL изображения'
                    }
                })} className="form-input"/>
            </label>
            {errors.image && <p className="form-error">{errors.image.message}</p>}

            <button type="submit" className="form-button-settings">Update Settings</button>

            {errors.root && <p className="form-error">{errors.root.message}</p>}

        </form>
            <div className="log-out-container">
            {login.isAuth && <button onClick={LogOut} className="log-out">Or click here to logout</button>}
            </div>
        </div>
    )
}

export default Settings