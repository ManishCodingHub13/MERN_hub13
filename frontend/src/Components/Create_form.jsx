import React from 'react'
import { useState } from 'react';
import axios from 'axios';

const Create_form = ({ onAdd }) => {
     const [task, setTask] = useState("");
     const handleAdd = () => {
          if (!task || !task.trim()) return;
          axios
               .post('http://localhost:5000/add', { task: task.trim() })
               .then(result => {
                    // notify parent so UI updates immediately
                    if (onAdd) onAdd(result.data);
                    // clear input
                    setTask("");
               })
               .catch(err => console.log(err));
     }
     return (
          <div className='create_form'>
               <input
                    type="text"
                    placeholder='Enter Task'
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
               />
               <button type="button" onClick={handleAdd}>Add To-Do</button>
          </div>
     )
}

export default Create_form