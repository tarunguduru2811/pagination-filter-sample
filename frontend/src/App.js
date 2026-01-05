import React, { useEffect, useState } from 'react'
import axios from "axios"

const App = () => {
  const [users,setUsers] = useState([]);
  const [page,setPage] = useState(1);
  const [totalPages,setTotalPages] = useState(null);
  const [search,setSearch] = useState("");
  const [role,setRole] = useState("");
  const [loading,setLoading] = useState(false);
  
//   const debounce = (fn,delay) => {
//     let timeout = null;
//     return (...args) => {
//         if(timeout){
//             clearTimeout(timeout)
//         }
//         timeout = setTimeout(()=>{
//             fn(...args)
//         },delay)
//     }
// }

  const fetchUsers = async () => {
    setLoading(true);
    try{
      const res = await axios("http://localhost:5000/api/users",{
        params:{search,role,page}
      })
      // const data = await res.json();
      console.log("Response....",res);
      setUsers(res.data.users);
      setTotalPages(res.data.totalPages);
    }catch(err){
      alert("Fetch Users Failed")
    }finally{
      setLoading(false)
    }
  }


  useEffect(()=>{
    fetchUsers();
    console.log("Users Data",users);
  },[role,page]);

  useEffect(()=>{
      const timeout = setTimeout(()=>{
        fetchUsers();
      },3000);

      return ()=>clearTimeout(timeout)

  },[search])
  
  if(loading){
    return <div>loading....</div>
  }

  return (
    <div className='container'>
      <label htmlFor='Search'>Search</label>
      <input
       value={search}
       onChange={(e)=>setSearch(e.target.value)}
       placeholder='Search....'
      />
      <label style={{margin:"10px"}}>
        Role
      </label>
      <select value={role} onChange={(e)=>setRole(e.target.value)}>
        <option value="">All</option>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      {
        users.length > 0 ? (
          <div style={{width:"70%",margin:"auto"}}>
          <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
           {
            users && users.map((u)=>(
              <tr>
                <td>{u.name}</td>
                <td>{u.age}</td>
                <td>{u.role}</td>
              </tr>
            ))
           }
          </tbody>
          </table>

          <div className='pagination'>
            <button disabled={page<=1} onClick={()=>setPage(page-1)}>Prev</button>
            <p><span className='pageNumber'> {page} </span> of {totalPages}</p>
            <button disabled={page>=totalPages} onClick={()=>setPage(page+1)}>Next</button>
          </div>
          </div>
        ):
        ( 
          <p>No Users Found</p>
        )
      }
      

    
    </div>
  )
}

export default App