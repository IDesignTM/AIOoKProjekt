import { useState } from 'react'

export default function AddCategory({ onAdd }: { onAdd: (name: string) => void }) {
  const [name, setName] = useState('')

  function handleSave(){
    if(name.trim() === ''){
      return;
    }

    setName('');
    onAdd(name.trim())
  }

  return (
    <div>
    <h2>Add category</h2>
    <input
      placeholder='Name'
      value={name}
      onChange={e => setName(e.target.value)}
      />
      <button onClick={handleSave}>Save</button>
    </div>
  )
}