interface SortProductProps {
  order: 'asc' | 'desc'
  onSort(order: 'asc' | 'desc'): void
}

export default function SortProduct({order, onSort}: SortProductProps) {

  return (
    <select value={order} onChange={(e) => {
      const value = e.target.value
      if (value === 'asc' || value === 'desc')
      {
        onSort(value)
      }
    }}>
      <option value={'asc'}>Expire Date ↑</option>
      <option value={'desc'}>Expire date ↓</option>
    </select>
  )
}