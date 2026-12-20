import { useState, useEffect } from "react"


function Doctors(){
    const [doctors, setDoctors ] = useState([])
    useEffect(() => {
        async function loading(){
            const res = await fetch("https://dummyjson.com/users?limit=8")
            const data = await res.json();
            setDoctors(data.users);
            console.log(data.users)
        }
        loading()
    }, [])
    return (
    <>
    <h1>Doctors {doctors.length}</h1>
    

    </>
    )
}

export default Doctors