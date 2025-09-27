import { useState, useEffect } from 'react'

interface User {
    id: string
    email: string
    name: string
}

export function useAuth() {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('superAdminToken')
        const userData = localStorage.getItem('superAdminUser')

        if (token && userData) {
            setIsAuthenticated(true)
            setUser(JSON.parse(userData))
        }

        setIsLoading(false)
    }, [])

    const login = async (email: string, password: string) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })

            if (!response.ok) {
                throw new Error('Login failed')
            }

            const data = await response.json()

            localStorage.setItem('superAdminToken', data.token)
            localStorage.setItem('superAdminUser', JSON.stringify(data.admin))

            setIsAuthenticated(true)
            setUser(data.admin)

            return { success: true }
        } catch (error) {
            return { success: false, error: 'Invalid credentials' }
        }
    }

    const logout = () => {
        localStorage.removeItem('superAdminToken')
        localStorage.removeItem('superAdminUser')
        setIsAuthenticated(false)
        setUser(null)
    }

    return {
        isAuthenticated,
        user,
        isLoading,
        login,
        logout,
    }
}
