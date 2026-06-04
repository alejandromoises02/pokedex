import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import PokemonDetailPage from '../pages/PokemonDetailPage';
import TeamPage from '../pages/TeamPage';
import ComparePage from '../pages/ComparePage';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/pokemon/:name', element: <PokemonDetailPage /> },
  { path: '/team', element: <TeamPage /> },
  { path: '/compare', element: <ComparePage /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
