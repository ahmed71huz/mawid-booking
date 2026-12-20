import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  useEffect(() => {
    async function loading() {
      const res = await fetch("https://dummyjson.com/users?limit=8");
      const data = await res.json();
      setDoctors(data.users);
    }
    loading();
  }, []);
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
