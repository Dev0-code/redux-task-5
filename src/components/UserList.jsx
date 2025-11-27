import React from 'react'
import { useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import fetchUser from '../redux/userAction'
function UserList() {
    const dispatch = useDispatch()
    const { loading, users, error } = useSelector((state) => state.users)

    useEffect(()=>{
        dispatch(fetchUser())
    },[])

    if(loading) return <p>Loading</p>
    if(error) return <p>Error : {error}</p>
  return (
    <>
    <ul>
        { users.map((u) => (
            <li key={u.id}>{u.name}</li>
        ))}
    </ul>
    </>
  )
}

export default UserList