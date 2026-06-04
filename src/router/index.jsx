import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import PokemonDetailPage from '../pages/PokemonDetailPage';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/pokemon/:name', element: <PokemonDetailPage /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
