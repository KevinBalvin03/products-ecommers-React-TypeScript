import { useEffect, useState } from "react"
import './App.css'
import ProductCard from './components/producto';

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

function App() {

  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  //Perdon no me acuerdo la sintaxis de map asi que tuve que imrpovisar
  const cards = []

  for (let i = 0; i < products.length; i++) {
    cards.push(
      <ProductCard
        key={products[i].id}
        title={products[i].title}
        price={products[i].price}
        image={products[i].image}
      />
    )
  }

  return (
    <>
    
      <div className="container">
        <h1 className="titulo-principal">Nuestros productos</h1>
        {cards}
      </div>
    </>
  )
}

export default App