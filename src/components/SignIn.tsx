import { useForm } from "react-hook-form"
import { NavLink, useNavigate } from "react-router"
import { UserContext } from "./UserContext"
import { useContext } from "react"
import '../styles/Forms.css'

interface SignInData {
    email: string
    password: string
}

function SignIn() {
    const navigate = useNavigate()
    const {register, handleSubmit, setError, formState: { errors } } = useForm<SignInData>()

    const login = useContext(UserContext)

    function submitForm(data: SignInData) {
        fetch('https://realworld.habsida.net/api/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'user': {
                'email': data.email,
                'password': data.password
                }
            })
        })
        .then(response => {
            return response.json()
        })
        .then(data => {
            if (data.errors) {
                setError('root', {
                    type: 'server',
                    message: 'Invalid email or password'
                })
            } else if (data.user) {
                localStorage.setItem('token', data.user.token)
                login.setIsAuth(true) 
                login.setUsername(data.user.username)
                login.setImage(data.user.image)
                navigate('/')
            }
        })
    }

    return (
        <div className="form-container">

            <div className="form-header">
                <h1>Sign In</h1>
                <NavLink to='/sign-up'>Need an account?</NavLink>
            </div>

                <form onSubmit={handleSubmit(submitForm)} className="form-content">
            <div className="form-field">
                <label>
                    <input type="email" placeholder="Email"
                    {...register('email', {
                    required: true,
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Некорректный email'
                    } 
                })} className="form-input"/>
                </label>
                {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>

            <div className="form-field">
                <label>
                    <input type="password" placeholder="Password"
                    {...register('password', {
                    required: 'Введите пароль',
                })}
                 className="form-input"/>
                </label>
                {errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>

            {errors.root && <p className="form-error">{errors.root.message}</p>}

                <button type="submit" className="form-button">Sign In</button>

                </form>
        </div>
    )
}

export default SignIn