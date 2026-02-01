import React, { useEffect, useState } from 'react'
import axios from 'axios'
import "./style/acceull.css"
import { Link } from 'react-router-dom';
function Acceuill() {
    const [categories,setCategories] = useState([]);
    useEffect(()=>{
        axios.get("http://localhost:4000/categories")
        .then(dt=>setCategories(dt.data))
        .catch(err=>console.log(err))
    },[])
  return (
    <div>
        <div className="container">
            {categories.map((c,ind)=>{
                return(
                    <>
                        <Link to={`/quiz/${c.id}`}><p className='category' key={ind}>{c.name}</p></Link>
                    </>
                )
            })}
        </div>
    </div>
  )
}

export default Acceuill