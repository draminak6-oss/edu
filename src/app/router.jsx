import { createBrowserRouter } from 'react-router-dom'

export const appRouter = createBrowserRouter([
  {
    path: '/',
    lazy: async () => {
      const { HomePage } = await import('../features/public/HomePage.jsx')
      return { Component: HomePage }
    },
  },
])
