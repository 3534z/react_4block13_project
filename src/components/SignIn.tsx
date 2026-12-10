import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { UserContext } from "./UserContext"
import { useContext } from "react"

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
                navigate('/')
            }
        })
    }

    return (
        <form onSubmit={handleSubmit(submitForm)}>
            <div>
                <label>
                    Email:
                    <input type="email" 
                    {...register('email', {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
                })}/>
                    
                </label>
            </div>

            <div>
                <label>
                    Password:
                    <input type="password" 
                    {...register('password', {
                    required: 'Введите пароль'
                })}/>
                </label>
            </div>
            {errors.root && <p>{errors.root.message}</p>}
            <div>
                <button>Sign In</button>
            </div>
        </form>
    )
}

export default SignIn