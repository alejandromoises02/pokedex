import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import PokemonDetailPage from '../pages/PokemonDetailPage';
import TeamPage from '../pages/TeamPage';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/pokemon/:name', element: <PokemonDetailPage /> },
  { path: '/team', element: <TeamPage /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
