import type { Product } from "./types/product"
import { Link } from "react-router-dom"
import './Products.css'

interface ProductItemProps {
  product: Product,
  categoryName: string,
  onDelete(id: number) : void
}

export default function ProductItem({product, categoryName, onDelete}: ProductItemProps) {
  const currentDate = new Date().setHours(0, 0, 0, 0)
  const expireDate = new Date(product.expire_date).setHours(0, 0, 0, 0)

  const timeDiff = Math.round((expireDate / (1000 * 60 * 60 * 24)) - (currentDate / (1000 * 60 * 60 * 24)))
  let expirationStatus = ''

  if(timeDiff < 0) { expirationStatus = 'expired'} 
  else if(timeDiff <= 3) { expirationStatus = 'pre-expired' }
  else { expirationStatus = ''}


  return (
    <li className={expirationStatus}>
      <Link to={`/products/${product.id}`}>{product.name}</Link>
      Expire date: {product.expire_date.toLocaleDateString()}
      Amount: {product.amount}
      Category: {categoryName}
      Tags: {product.tags.join(', ')}
      <Link to={`/products/${product.id}/edit`}>Edit</Link>
      <button onClick={() => onDelete(product.id)}>Delete</button>
    </li>
  )
}