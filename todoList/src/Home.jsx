import React, { useEffect, useState } from 'react'
import Create from './Create'
import axios from 'axios'

function Home() {
  const [todos, setTodos] = useState([])

  const loadTodos = () => {
    axios.get('http://localhost:3000/get')
      .then(res => setTodos(res.data))
      .catch(err => console.log(err))
  }

  useEffect(() => { loadTodos() }, [])

  const markTask = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/mark/${id}`)
      loadTodos()
    } catch (err) { console.error(err) }
  }

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/delete/${id}`)
      loadTodos()
    } catch (err) { console.error(err) }
  }

  return (
    <div className="home">
      <h2>Todo list</h2>
      <Create onAdd={loadTodos} />
      {
        todos.length === 0
          ? <div><h2>No record</h2></div>
          : todos.map((todo) => (
              <div className="todo_item" key={todo._id}>
                <button
                  className={`mark_btn ${todo.done ? 'done' : ''}`}
                  onClick={() => markTask(todo._id)}
                  aria-label="mark done"
                >
                  {todo.done ? '✓' : ''}
                </button>

                <span
                  className={`todo_text ${todo.done ? 'done' : ''}`}
                  onClick={() => markTask(todo._id)}
                >
                  {todo.task}
                </span>

                <button className="delete_btn" onClick={() => deleteTask(todo._id)}>✖</button>
              </div>
            ))
      }
    </div>
  )
}

export default Home