import React, { useEffect, useState } from "react";

function GetData() {
   // using state management, manage
   // error, loading and success states
   const [data, setData] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(false);

   useEffect(() => {
      fetch("https://jsonplaceholder.typicode.com/users/1")
         .then(res => {
            if (!res.ok) { throw new Error("Network response was not ok") }
            return res.json();
         })
         .then(setData)
         .catch(err => {
            console.log(err);
            setError(true);
         })
         .finally(() => setLoading(false));
   }, []);


   // call the fetch data function when the
   // page loads
   if (loading) return <h2>Loading data…</h2>;

   // Here is the basic data boilerplate
   if (error) return < h2 > Error fetching data</h2 >;
   return (
      <>
         {/* do not edit the code below this line */}
         <h2>Name: {data.name}</h2>
         <h2>Email: {data.email}</h2>
         <h2>Username: {data.username}</h2>
      </>
   );
}

export default GetData;
