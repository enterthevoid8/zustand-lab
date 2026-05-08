import React, { useEffect, useState } from 'react'
import Section from './Section'
import { useTodoStore, todoSelectors } from '../stores/todoStore'

export default function TodoDemo() {
  const [title, setTitle] = useState('')
  const todos = useTodoStore(todoSelectors.todos)
  const activeCount = useTodoStore(todoSelectors.activeCount)
  const completedCount = useTodoStore(todoSelectors.completedCount)
  const filter = useTodoStore(todoSelectors.filter)
  const loading = useTodoStore(todoSelectors.loading)
  const error = useTodoStore(todoSelectors.error)
  const loadTodos = useTodoStore((state) => state.loadTodos)
  const addTodo = useTodoStore((state) => state.addTodo)
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const removeTodo = useTodoStore((state) => state.removeTodo)
  const clearCompleted = useTodoStore((state) => state.clearCompleted)
  const resetTodos = useTodoStore((state) => state.resetTodos)
  const setFilter = useTodoStore((state) => state.setFilter)
  const getVisibleTodos = useTodoStore((state) => state.getVisibleTodos)

  useEffect(() => {
    const unsubscribe = useTodoStore.subscribe(
      (state) => state.todos.length,
      (todoCount, previousTodoCount) => {
        console.log('Todo count changed:', { previousTodoCount, todoCount })
      },
    )
    return unsubscribe
  }, [])

  const visibleTodos = getVisibleTodos()

  const handleSubmit = async (event) => {
    event.preventDefault()
    await addTodo(title)
    setTitle('')
  }

  return (
    <Section
      title="3. Real Store: async actions, optimistic update, devtools, persist, immer, subscribeWithSelector"
      description="Todo store demonstrates most day-to-day Zustand patterns in one practical example. Try adding a todo containing 'fail' to see rollback."
    >
      <div className="card">
        <div className="stats">
          <span>Total: {todos.length}</span>
          <span>Active: {activeCount}</span>
          <span>Completed: {completedCount}</span>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add todo, try: learn middleware"
          />
          <button type="submit">Add</button>
        </form>

        <div className="row">
          <button onClick={loadTodos}>{loading ? 'Loading...' : 'Load sample todos'}</button>
          {['all', 'active', 'completed'].map((item) => (
            <button
              key={item}
              className={filter === item ? 'active' : 'secondary'}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
          <button className="secondary" onClick={clearCompleted}>Clear completed</button>
          <button className="danger" onClick={resetTodos}>Reset store</button>
        </div>

        {error ? <p className="error">{error}</p> : null}

        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                {todo.title}
              </label>
              <button className="link" onClick={() => removeTodo(todo.id)}>Remove</button>
            </li>
          ))}
        </ul>

        <pre>{`useTodoStore.subscribe(selector, listener) + devtools + persist + immer`}</pre>
      </div>
    </Section>
  )
}
