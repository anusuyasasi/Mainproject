// src/index.js
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';

// Redux
import { Provider } from 'react-redux';
import store from './store';

// Router
import { BrowserRouter as Router } from 'react-router-dom';

// Snackbar Notifications
import { SnackbarProvider } from 'notistack';

// Render the App
ReactDOM.render(
  <React.StrictMode>
    <Provider store={store}>
      <SnackbarProvider
        maxSnack={3} // Maximum number of snackbars shown at once
        anchorOrigin={{
          vertical: 'bottom', // Snackbar position: bottom-center
          horizontal: 'center',
        }}
      >
        <Router>
          <App />
        </Router>
      </SnackbarProvider>
    </Provider>
  </React.StrictMode>,
  document.getElementById('root')
);