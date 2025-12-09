import React, { useEffect, useState } from 'react'

function Products() {

  const [products, setProduct] = useState([])
  const [isLoading, setIsLoading] = useState([])
  const apiUrl = "https://fakestoreapi.com/products";

  useEffect(() => {
    fetch(apiUrl).then((res) => res.json()).then((data) => {
      console.log(data)
      setProduct(data)
      setIsLoading(false)
    })
  }, [])

  const lsProducts = products.map((product) => <>
    <div className='col-md-3 '>
      <div class="card" >
      <img src={product.image} class="card-img-top" alt="..."/>
        <div class="card-body">
          <h5 class="card-title">{product.title}</h5>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
          <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
    </div>
    </div>
  </>)

  if(isLoading){
    return <div className='text-center'>
      <p>Loading.......</p>
    </div>
  }
  return (
    <div className='container row'>
        {lsProducts}
    </div>
  )
}

export default Products
