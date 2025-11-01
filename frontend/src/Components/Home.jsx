import React, { useState, useEffect } from 'react'
import Create from './Create_form'
import axios from 'axios'
import { BsCircleFill, BsTrashFill } from 'react-icons/bs'

const Home = () => {
     const [todos, setTodos] = useState([])

     useEffect(() => {
          // backend provides /todos
          axios
               .get('http://localhost:5000/get')
               .then(result => setTodos(result.data))
               .catch(err => console.log(err))
     }, [])

     const handleDel = (id) => {
          axios.delete(`http://localhost:5000/delete/${id}`)
               .then(result => {
                    console.log('Deleted:', result.data)
                    setTodos(todos.filter(todo => todo._id !== id)) // update UI
               })
               .catch(err => console.log(err))
     }


     return (
          <div className='home'>
               <h1>To-Do List</h1>
               <Create onAdd={(newTodo) => setTodos(prev => [newTodo, ...prev])} />

               {
                    todos.length === 0
                         ?
                         (
                              <div className="no-record">
                                   <h2>No Record</h2>
                              </div>
                         )
                         :
                         (
                              <div className="todo-list">
                                   {
                                        todos.map(todo => (
                                             <div key={todo.id || todo._id} className="todo-item">
                                                  <div className="checkbox">
                                                       <BsCircleFill className="icon" />
                                                       <span className={`todo-task ${todo.completed ? 'completed' : ''}`}>
                                                            {todo.task}
                                                       </span>
                                                  </div>
                                                  <BsTrashFill className="icon delete-icon" onClick={() => handleDel(todo._id || todo.id)} />
                                             </div>
                                        ))
                                   }
                              </div>
                         )
               }
          </div>
     )
}

export default Home
