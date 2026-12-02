import React, { createContext, useEffect, useState } from 'react'
import { useContext } from 'react'
import { dataContext } from './AuthContext'
import axios from 'axios'

export const userDataContext = createContext()


const UserContext = ({children}) => {
    const {serverUrl} = useContext(dataContext)
    const [userData, setUserdata] = useState(null)
    const [loading, setLoading] = useState(true)

    const getCurrentUser = async ()=>{
        try {
            let result = await axios.get(serverUrl + "/api/user/currentuser",{withCredentials:true})
            setUserdata(result.data)
        } catch {
            setUserdata(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(()=>{
getCurrentUser()
    },[])



    const value = {
        userData,
        setUserdata,
        loading,
        setLoading,
        getCurrentUser
    }

  return (
<userDataContext.Provider value={value}>
    {children}
</userDataContext.Provider>
  )
}

export default UserContext