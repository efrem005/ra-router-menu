import { createBrowserRouter } from 'react-router'
import MenuTemplate from './layout/Layout'
import DriftPage from './pages/Drift'
import ForzaPage from './pages/Forza'
import HomePage from './pages/Home'
import NotFoundPage from './pages/NotFound'
import TimeAttackPage from './pages/TimeAttack'

export const router = createBrowserRouter([
	{
		path: '/ra-router-menu/',
		element: <MenuTemplate />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: '/ra-router-menu/drift', element: <DriftPage /> },
			{ path: '/ra-router-menu/timeattack', element: <TimeAttackPage /> },
			{ path: '/ra-router-menu/forza', element: <ForzaPage /> },
			{ path: '*', element: <NotFoundPage /> },
		]
	}
])