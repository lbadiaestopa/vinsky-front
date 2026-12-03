import client from './client'

const generateCodeVerifier = () => {
    const bytes = crypto.getRandomValues(new Uint8Array(32))

    return Array.from(bytes, (byte) =>
        byte.toString(16).padStart(2, '0')
    ).join('')
}

const generateCodeChallenge = async (verifier) => {
    const encoded = new TextEncoder().encode(verifier)
    const hash = await crypto.subtle.digest('SHA-256', encoded)

    return Array.from(new Uint8Array(hash), (byte) =>
        byte.toString(16).padStart(2, '0')
    ).join('')
}

export const redirectToGoogle = async () => {
    const verifier = generateCodeVerifier()
    const challenge = await generateCodeChallenge(verifier)

    sessionStorage.setItem('google_code_verifier', verifier)

    const apiUrl = client.defaults.baseURL.replace(/\/+$/, '')

    window.location.assign(
        `${apiUrl}/auth/google/redirect?code_challenge=${challenge}`
    )
}

export const exchangeGoogleCode = async (code, verifier) => {
    const response = await client.post('/auth/google/exchange', {
        code,
        code_verifier: verifier,
    })

    return response.data
}