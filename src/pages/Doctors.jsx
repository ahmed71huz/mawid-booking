import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("")
  useEffect(() => {
    load();
  }, []);

  async function load(){
    try{
        const res = await fetch("https://dummyjson.com/users?limit=8")
        if(!res.ok) throw new Error("Server error");
        const data = await res.json();
        setDoctors(data.users);
    }catch(err){
        setError("Could not load doctors")
    }finally {
        setLoading(false);
    }
  }
  if(loading)return <p>Loading ..</p>
  if(error) return <p>{error}</p>
  return (
    <>
      <h1>Doctors</h1>
      <div>
        {doctors.map((d) => (
          <div key={d.id}>
            <img src={d.image} alt={d.firstName} />
            <h3>
              {d.firstName} {d.lastName}
            </h3>
            <Link to={"/book/" + d.id}> Book</Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default Doctors;
