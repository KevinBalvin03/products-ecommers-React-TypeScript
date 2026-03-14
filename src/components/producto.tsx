import '../components/producto.css'

type Props = {
  title: string
  price: number
  image: string
}

const ProductCard = ({ title, price, image }: Props) => {
  return (
    <div className="contenedor-producto">
      <img src={image} width="100" />
      <h3>{title}</h3>
      <p>${price}</p>
      <button>Comprar</button>
    </div>
  )
}

export default ProductCard