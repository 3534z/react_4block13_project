import { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { NavLink, useNavigate } from 'react-router'
import { UserContext } from './UserContext'
import '../styles/Forms.css'

interface Data {
    username: string
    email: string
    password: string
    repeatPassword: string
    agreement: boolean
}

function SignUp() {
    const {register, handleSubmit,
        formState: {errors}, setError, getValues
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
                login.setImage(data.user.image)
                navigate('/')
            }
        })
    }

    return (
        <div className='form-container'>

            <div className='form-header'>
                <h1>Sign Up</h1>
                <NavLink to='/sign-in'>Have an account?</NavLink>
            </div>

            <form onSubmit={handleSubmit(submitForm)} className='form-content'>

            <div className='form-field'>
                <input type="text" 
                placeholder='Username'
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
                })} className='form-input'/>
                {errors.username && <p className='form-error'>{errors.username.message}</p>}
            </div>

            <div className='form-field'>
                <input type="email" 
                placeholder='Email address'
                {...register('email', {
                    required: 'Введите email',
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Введите корректный email'
                    } 
                })} className='form-input'/>
                {errors.email && <p className='form-error'>{errors.email.message}</p>}
            </div>

            <div className='form-field'>
                <input type="password" 
                placeholder='Password'
                {...register('password', {
                    required: true,
                    minLength:{
                        value: 6,
                        message: 'Пароль должен содержать минимум 6 символов'
                    },
                    maxLength: {
                        value: 40,
                        message: 'Пароль должен содержать максимум 40 символов'
                    }
                })} className='form-input'/>
                {errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>

            <div className='form-field'>
                <input type="password"
                placeholder='Repeat Password'
                {...register('repeatPassword', {
                    required: 'Повторите пароль',
                    validate: (value) => {
                        if (value === getValues('password')) {
                            return true
                        } else {
                            return 'Пароли не совпадают'
                        }
                    }
                })} className='form-input'/>
                {errors.repeatPassword && <p className="form-error">{errors.repeatPassword.message}</p>}
            </div>

            <div className='form-checkbox'>
                <label>
                <input type="checkbox"
                {...register('agreement', {
                    required: 'Необходимо согласиться на обработку персональных данных',
                })}/>
                I agree to the processing of my personal information
                </label>
                {errors.agreement && <p className='form-error'>{errors.agreement.message}</p>}
            </div>
            {serverError && <p className='form-error'>{serverError}</p>}
                <button type='submit' className='form-button'>Sign Up</button>
        </form>
        </div>
    )
}

export default SignUp
