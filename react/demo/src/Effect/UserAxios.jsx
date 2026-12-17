import axios from 'axios'
import React, { useEffect, useState } from 'react'

function UserAxios() {

    const [user, setuser] = useState([])

    useEffect(()=>{
        fetchuser()
    },[])

    const fetchuser=async()=>{
        try {
            const res = await axios.get("https://jsonplaceholder.typicode.com/users")
            console.log(res.data)
            setuser(res.data)
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div>UserAxios
         <table className="table">
                <thead>
                    <tr>
                        <th scope="col">#Id</th>
                        <th scope="col">name</th>
                        <th scope="col">email</th>
                        <th scope="col">city</th>
                        <th scope="col">compnay</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        user && user.map((data,index) => {
                            return (
                                <tr key={data.id}>
                                    <th scope="row">{data.id}</th>
                                    <td>{data.name}</td>
                                    <td>{data.email}</td>
                                    <td>{data.address.city}</td>
                                    <td>{data.company.name}</td>
                                </tr>
                            )
                        })
                    }

                </tbody>
            </table>
    </div>
  )
}

export default UserAxios