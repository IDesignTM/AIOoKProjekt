import { useState } from 'react'
import './App.css'
import type { Product } from './types/product'
import type { Category } from './types/category'

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  return (
    <>
    </>
  )
}

export default App
