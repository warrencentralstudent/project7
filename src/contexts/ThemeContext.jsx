import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const defaultTheme = {
    theme: "light",
    setTheme: () => {}
}

const ThemeContext = createContext(defaultTheme)

export function ThemeProvider({ children }) {
    const [theme, setTheme] = () => localStorage.getItem('theme') || 'light'

    useEffect(() => {
        localStorage.setItem('theme', theme)
        document.documentElement.classList.remove('theme-light','theme-dark')
        document.documentElement.classList.add(theme === 'dark' ? 'theme-dark' : 'theme-light')
    }, [theme])
    const toggleTheme = () => {
        setTheme(t => (t === 'light' ? 'dark' : 'light'));
    };

    const value = useMemo(() => ({ theme, toggleTheme }), [theme])

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
    return ctx
}