import { useEffect, useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { exchangeGoogleCode } from '../api/googleAuth'

const ERROR_MESSAGES = {
    authentication_cancelled: 'Google authentication was cancelled.',
    invalid_state: 'Your authentication session is invalid. Please try again.',
    invalid_request: 'Invalid authentication request. Please try again.',
    identity_not_verified: 'Google could not verify your identity.',
    unsupported_account: 'Only Gmail and Google Workspace accounts are supported.',
    email_not_verified: 'Please verify your email address before logging in.',
    account_exists: 'An account with this email already exists. Please use your usual login method.',
    authentication_failed: 'Unable to complete Google authentication. Please try again.',
}

function GoogleAuthCallback() {
    const [error, setError] = useState(null)
    const hasStarted = useRef(false)
    const { persistSession } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (hasStarted.current) return

        hasStarted.current = true

        const authenticate = async () => {
            const params = new URLSearchParams(window.location.search)
            const code = params.get('code')
            const errorCode = params.get('error')
            const verifier = sessionStorage.getItem('google_code_verifier')

            sessionStorage.removeItem('google_code_verifier')
            window.history.replaceState(window.history.state, '', window.location.pathname)

            if (errorCode) {
                setError(
                    Object.hasOwn(ERROR_MESSAGES, errorCode)
                        ? ERROR_MESSAGES[errorCode]
                        : ERROR_MESSAGES.authentication_failed
                )
                return
            }

            if (!code || !verifier) {
                setError(ERROR_MESSAGES.invalid_request)
                return
            }

            try {
                const data = await exchangeGoogleCode(code, verifier)

                persistSession(data)
                navigate('/home', { replace: true })
            } catch (error) {
                if (error.response?.status === 401) {
                    setError('Your authentication request is invalid or has expired. Please try again.')
                } else {
                    setError(ERROR_MESSAGES.authentication_failed)
                }
            }
        }

        authenticate()
    }, [persistSession, navigate])

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <h1 className="text-2xl font-semibold mb-6">
                    {error ? 'Authentication failed' : 'Signing you in...'}
                </h1>

                {error ? (
                    <>
                        <p className="text-sm text-red-600 mb-6">
                            {error}
                        </p>

                        <Link
                            to="/login"
                            replace
                            className="block text-center rounded-lg bg-black text-white text-sm font-medium py-2 border border-black"
                        >
                            Back to Login
                        </Link>
                    </>
                ) : (
                    <p className="text-sm text-gray-600">
                        Please wait while we complete your Google authentication.
                    </p>
                )}
            </div>
        </div>
    )
}

export default GoogleAuthCallback