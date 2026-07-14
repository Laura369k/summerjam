import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PetProvider } from './context/PetContext'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { PetsPage } from './pages/Pets'
import { DietTracker } from './pages/DietTracker'
import { WeightCheck } from './pages/WeightCheck'
import { FoodPicks } from './pages/FoodPicks'
import { Assistant } from './pages/Assistant'
import { Shop } from './pages/Shop'
import { Vets } from './pages/Vets'
import { Reminders } from './pages/Reminders'
import { Guides } from './pages/Guides'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'pets', element: <PetsPage /> },
      { path: 'diet', element: <DietTracker /> },
      { path: 'weight', element: <WeightCheck /> },
      { path: 'food', element: <FoodPicks /> },
      { path: 'assistant', element: <Assistant /> },
      { path: 'shop', element: <Shop /> },
      { path: 'vets', element: <Vets /> },
      { path: 'reminders', element: <Reminders /> },
      { path: 'guides', element: <Guides /> },
      { path: '*', element: <Dashboard /> },
    ],
  },
])

export default function App() {
  return (
    <PetProvider>
      <RouterProvider router={router} />
    </PetProvider>
  )
}
