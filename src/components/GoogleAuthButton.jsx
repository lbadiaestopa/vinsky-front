import { redirectToGoogle } from '../api/googleAuth'

function GoogleAuthButton({
    disabled = false,
    isRedirecting,
    onRedirectingChange,
    onError,
}) {
    const handleClick = async () => {
        if (disabled || isRedirecting) return

        onRedirectingChange(true)

        try {
            await redirectToGoogle()
        } catch {
            onRedirectingChange(false)
            onError?.('Unable to connect to Google. Please try again.')
        }
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={disabled || isRedirecting}
            className="w-full flex items-center justify-center gap-3 rounded-lg border border-gray bg-white text-black text-sm font-medium py-2 hover:bg-gray-50 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#4285F4" d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5.13h6.62c3.87-3.57 6.07-8.83 6.07-14.8z" />
                <path fill="#34A853" d="M24 44c5.51 0 10.13-1.83 13.51-4.74l-6.62-5.13c-1.83 1.23-4.17 1.96-6.89 1.96-5.33 0-9.85-3.6-11.47-8.44H5.7v5.29A20 20 0 0 0 24 44z" />
                <path fill="#FBBC05" d="M12.53 27.65a12 12 0 0 1 0-7.3v-5.29H5.7a20 20 0 0 0 0 17.88z" />
                <path fill="#EA4335" d="M24 11.91c3 0 5.69 1.03 7.81 3.05l5.86-5.86C34.12 5.8 29.5 4 24 4A20 20 0 0 0 5.7 15.06l6.83 5.29C14.15 15.51 18.67 11.91 24 11.91z" />
            </svg>

            {isRedirecting ? 'Connecting to Google...' : 'Continue with Google'}
        </button>
    )
}

export default GoogleAuthButton