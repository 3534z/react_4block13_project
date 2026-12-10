import { useContext, useState } from 'react'
import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router'
import { UserContext } from './UserContext'

interface Data {
    username: string
    email: string
    password: string
    repeatPassword: string
    agreement: boolean
}

function SignUp() {
    const {register, handleSubmit,
        formState: {errors}, watch, setError
    } = useForm<Data>()
    const [serverError, setServerError] = useState('')

    const login = useContext(UserContext)

    const navigate = useNavigate()
    
    function submitForm(data: Data) {
        setServerError('')
        fetch('https://realworld.habsida.net/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'user': {
                'username': data.username,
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
                <label>Username:</label>
                <input type="text" 
                placeholder='Enter your username'
                {...register('username', {
                    required: true,
                    minLength: 3,
                    maxLength: 20
                })}/>
            </div>
            <div>
                <label>Email:</label>
                <input type="email" 
                placeholder='Enter your email'
                {...register('email', {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
                })}/>
            </div>
            <div>
                <label>Password</label>
                <input type="password" 
                placeholder='Enter your password'
                {...register('password', {
                    required: 'Введите пароль',
                    minLength:{
                        value: 6,
                        message: 'Пароль должен содержать минимум 6 символов'
                    },
                    maxLength: 40
                })}/>
                {errors.password && <p>{errors.password.message}</p>}
            </div>
            <div>
                <label>Repeat password:</label>
                <input type="password"
                placeholder='Enter your password'
                {...register('repeatPassword', {
                    required: true,
                    minLength: 6,
                    maxLength: 40,
                    validate: (value) => value === watch('password') || 'Пароли не совпадают'
                })}/>
                {errors.repeatPassword && <p>{errors.repeatPassword.message}</p>}
            </div>
            <div>
                <label>
                <input type="checkbox"
                {...register('agreement', {
                    required: true
                })}/>
                Я согласен с условиями 
                </label>
            </div>
            {serverError && <p>{serverError}</p>}
            <div>
                <button type='submit'>Sign Up</button>
            </div>
        </form>
    )
}

export default SignUp