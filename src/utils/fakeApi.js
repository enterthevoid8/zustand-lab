const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const sampleTodos = [
  { id: crypto.randomUUID(), title: 'Learn Zustand selectors', completed: true },
  { id: crypto.randomUUID(), title: 'Try persist middleware', completed: false },
  { id: crypto.randomUUID(), title: 'Open Redux DevTools', completed: false },
]

export async function fetchTodos() {
  await delay(650)
  return sampleTodos
}

export async function saveTodo(title) {
  await delay(450)
  if (title.toLowerCase().includes('fail')) {
    throw new Error('Fake API rejected this todo because it contains "fail".')
  }
  return {
    id: crypto.randomUUID(),
    title,
    completed: false,
  }
}

export async function fetchUser() {
  await delay(500)
  return {
    id: 101,
    name: 'Lalit Saini',
    role: 'Senior Software Engineer',
    location: 'India',
  }
}
