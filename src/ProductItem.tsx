import type { Product } from "./types/product"
import { Link } from "react-router-dom"
import './Products.css'

interface ProductItemProps {
  product: Product,
  categoryName: string,
  onDelete(id: string) : void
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
    <li className={`product-item ${expirationStatus}`}>
      <div className="product-info">
        <Link className="product-name" to={`/products/${product.id}`}>{product.name}</Link>
        <div className="product-meta">
          <span>Expire date: {product.expire_date.toLocaleDateString()}</span>
          <span>Amount: {product.amount}</span>
          <span>Category: {categoryName}</span>
          <span>Tags: {product.tags.join(', ')}</span>
        </div>
      </div>
      <div className="product-actions">
        <Link className="btn-edit" to={`/products/${product.id}/edit`}>Edit</Link>
        <button className="btn-delete" onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </li>
  )
}