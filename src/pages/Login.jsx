import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import FormInput from '../components/FormInput'
import client from '../api/client'
import GoogleAuthButton from '../components/GoogleAuthButton'

function Login() {
    const location = useLocation()
    const [email, setEmail] = useState(location.state?.email ?? '')
    const [infoMessage, setInfoMessage] = useState(location.state?.message ?? '')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [emailNotVerified, setEmailNotVerified] = useState(false)
    const [resending, setResending] = useState(false)
    const [isRedirecting, setIsRedirecting] = useState(false)
    const isBusy = isSubmitting || resending || isRedirecting
    const { token, login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (isBusy) return

        setError(null)
        setInfoMessage('')
        setEmailNotVerified(false)
        setIsSubmitting(true)

        try {
            await login(email, password)
            navigate('/home')
        } catch (err) {
            if (err.response?.status === 403) {
                setError('Please verify your email address before logging in.')
                setEmailNotVerified(true)
            } else {
                setError('Incorrect email or password')
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    useEffect(() => {
        if (token) {
            navigate('/home')
        }
    }, [token])

    useEffect(() => {
        if (location.state?.message) {
            navigate(location.pathname, {
                replace: true,
                state: null,
            })
        }
    }, [location.state, location.pathname, navigate])

    const handleResendVerification = async () => {
        if (isBusy) return

        try {
            setResending(true)

            await client.post('/email/verification-notification', {
                email,
            })

            setError('If your email address is registered and not verified, a verification link has been sent.')
            setEmailNotVerified(false)
        } catch {
            setError('Unable to resend verification email. Please try again later.')
        } finally {
            setResending(false)
        }
    }

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <h1 className="text-2xl font-semibold mb-6 ms-1">
                    Login to Vinsky
                </h1>

                {infoMessage && (
                    <div
                        role="status"
                        className="rounded-lg bg-blue-50 p-3 mb-4 text-sm text-blue-800"
                    >
                        {infoMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <FormInput
                        id="email"
                        name="email"
                        label="Email"
                        type="email"
                        value={email}
                        autoComplete="email"
                        required
                        disabled={isBusy}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <FormInput
                        label="Password"
                        type="password"
                        value={password}
                        autoComplete="current-password"
                        required
                        disabled={isBusy}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && (
                        <p className="text-sm text-red-600 ms-1">
                            {error}
                        </p>
                    )}

                    {emailNotVerified && (
                        <button
                            type="button"
                            onClick={handleResendVerification}
                            disabled={isBusy}
                            className="text-sm font-medium underline text-left ms-1 hover:cursor-pointer hover:text-gray disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {resending ? 'Sending...' : 'Resend verification email'}
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={isBusy}
                        className="rounded-lg bg-black text-white text-sm font-medium py-2 mt-2 border border-black hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div className="flex items-center gap-4 my-5">
                    <div className="flex-1 border-t border-gray-200" />
                    <span className="text-sm text-gray-500">or</span>
                    <div className="flex-1 border-t border-gray-200" />
                </div>

                <GoogleAuthButton
                    disabled={isBusy}
                    isRedirecting={isRedirecting}
                    onRedirectingChange={setIsRedirecting}
                    onError={(message) => {
                        setEmailNotVerified(false)
                        setError(message)
                    }}
                />

                <p className="text-sm mt-4">
                    I don't have an account.{` `}
                    <Link to="/register" className="font-medium underline">
                        Register now
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login