import React, { useState } from 'react'
import axios from 'axios'

function Create({ onAdd }) {
  const [task, setTask] = useState('')

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!task.trim()) return
    try {
      const { data } = await axios.post('http://localhost:3000/add', { task })
      setTask('')
      if (onAdd) onAdd()        // re-fetch list in parent
      // or: if (onAdd) onAdd(data) to allow optimistic insert
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <form className="create_form" onSubmit={handleAdd}>
      <input value={task} onChange={e => setTask(e.target.value)} placeholder="Add todo" />
      <button type="submit">Add</button>
    </form>
  )
}

export default Create