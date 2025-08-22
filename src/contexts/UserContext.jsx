import { createContext, useContext, useMemo, useState } from 'react'

const defaultContext = {
    user: null,
    setUser: () => {},
};
const UserContext = createContext(defaultContext);


export function UserProvider({ children }) {
    const [user, setUser] = useState({username: 'student', avatar: 'https://i.pravatar.cc/128?img=13'})
    const updateUsername = (name) => setUser(u => ({...u, username: name}))
    // TODO: create an arrow function called updateUserName = (name) =>   call setUser passing in u=> ({ ...u, username: name})

    const value = useMemo(() => ({ user, updateUsername }), [user])
    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
    const ctx = useContext(UserContext)
    if (!ctx) throw new Error('useUser must be used within a UserProvider')
    return ctx
}