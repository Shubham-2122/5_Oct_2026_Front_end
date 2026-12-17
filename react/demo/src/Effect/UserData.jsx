import React, { useEffect, useState } from 'react'

function UserData() {

    const [user, setuser] = useState([])

    useEffect(() => {
        fethdata()
    }, [])

    const fethdata = () => {
        fetch("https://jsonplaceholder.typicode.com/users", {
            method: "GET"
        })
            .then((res) => {
                return res.json()
            })
            .then((res) => {
                // console.log(res)
                setuser(res)
            })
    }

    // console.log(user)
    return (
        <div>
            <h1>Userdata show </h1>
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

export default UserData