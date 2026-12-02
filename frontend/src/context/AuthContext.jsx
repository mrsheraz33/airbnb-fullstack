import React, { createContext } from 'react'

export const dataContext = createContext()


function AuthContext({children}) {

    const serverUrl = import.meta.env.VITE_SERVER_URL
    const value = {
        serverUrl
    }

  return (
    <dataContext.Provider value={value}>
        {children}
    </dataContext.Provider>
  )
}

export default AuthContext