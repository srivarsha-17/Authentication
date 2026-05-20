import React,{useState,useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

const MainPage = () => {
  const navigate = useNavigate()
  const [loggedInUser,setLoggedInUser] = useState('')
  const [products,setProducts] = useState([])

  useEffect(()=>{
    setLoggedInUser(localStorage.getItem('name'))

  },[])

  const handleLogOut = (e)=>{
    localStorage.removeItem('token')//we are remove the token and the name from the local storage 
    localStorage.removeItem('name')

    setTimeout(()=>{
      navigate('/login')
    },1000);

  }

  const fetchProducts = async ()=>{
    try{
      fetch('http://localhost:8080/products',{
        headers : {'Authorization': localStorage.getItem('token')}
      }).then(res=>res.json()).then(data=>setProducts(data))//give the product link and als jwt token for it to work 

    }catch(err){
      console.log(err)

    }
  }
    useEffect(()=>{
      fetchProducts()

    },[])
  
  return (
    <div>
     <h1>{loggedInUser}</h1>
     <button onClick = {handleLogOut}>Logout</button>
     {products.map((item)=>{
      return(
        <div key = {item._id}>

          {item.name}: {item.price}
        </div>
      )

     })}
    </div>
  )
}

export default MainPage
