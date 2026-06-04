import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { Toaster } from 'react-hot-toast';
import { store, persistor } from './store';
import AppRouter from './router';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppRouter />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: '10px',
              background: '#222',
              color: '#fff',
              fontSize: '0.85rem',
              padding: '10px 16px',
            },
            success: { iconTheme: { primary: '#FFD700', secondary: '#222' } },
            error:   { iconTheme: { primary: '#e63f2a', secondary: '#fff' } },
          }}
        />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
