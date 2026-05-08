import { create } from 'zustand'
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { fetchTodos, saveTodo } from '../utils/fakeApi'

const initialState = {
  todos: [],
  loading: false,
  error: '',
  filter: 'all',
}

export const useTodoStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        immer((set, get) => ({
          ...initialState,
          setFilter: (filter) => set({ filter }, false, 'todos/setFilter'),
          loadTodos: async () => {
            set({ loading: true, error: '' }, false, 'todos/loadTodos:start')
            try {
              const todos = await fetchTodos()
              set({ todos, loading: false }, false, 'todos/loadTodos:success')
            } catch (error) {
              set({ error: error.message, loading: false }, false, 'todos/loadTodos:error')
            }
          },
          addTodo: async (title) => {
            const trimmedTitle = title.trim()
            if (!trimmedTitle) return

            const optimisticTodo = {
              id: crypto.randomUUID(),
              title: `${trimmedTitle} (saving...)`,
              completed: false,
              optimistic: true,
            }

            set((state) => {
              state.todos.unshift(optimisticTodo)
              state.error = ''
            }, false, 'todos/addTodo:optimistic')

            try {
              const savedTodo = await saveTodo(trimmedTitle)
              set((state) => {
                const index = state.todos.findIndex((todo) => todo.id === optimisticTodo.id)
                if (index !== -1) state.todos[index] = savedTodo
              }, false, 'todos/addTodo:success')
            } catch (error) {
              set((state) => {
                state.todos = state.todos.filter((todo) => todo.id !== optimisticTodo.id)
                state.error = error.message
              }, false, 'todos/addTodo:error')
            }
          },
          toggleTodo: (id) => set((state) => {
            const todo = state.todos.find((item) => item.id === id)
            if (todo) todo.completed = !todo.completed
          }, false, 'todos/toggleTodo'),
          removeTodo: (id) => set((state) => {
            state.todos = state.todos.filter((todo) => todo.id !== id)
          }, false, 'todos/removeTodo'),
          clearCompleted: () => set((state) => {
            state.todos = state.todos.filter((todo) => !todo.completed)
          }, false, 'todos/clearCompleted'),
          resetTodos: () => set(initialState, false, 'todos/reset'),
          getVisibleTodos: () => {
            const { todos, filter } = get()
            if (filter === 'active') return todos.filter((todo) => !todo.completed)
            if (filter === 'completed') return todos.filter((todo) => todo.completed)
            return todos
          },
        })),
      ),
      {
        name: 'zustand-lab-todos',
        partialize: (state) => ({ todos: state.todos, filter: state.filter }),
      },
    ),
    { name: 'Zustand Todo Store' },
  ),
)

export const todoSelectors = {
  todos: (state) => state.todos,
  loading: (state) => state.loading,
  error: (state) => state.error,
  filter: (state) => state.filter,
  activeCount: (state) => state.todos.filter((todo) => !todo.completed).length,
  completedCount: (state) => state.todos.filter((todo) => todo.completed).length,
  totalCount: (state) => state.todos.length,
}
