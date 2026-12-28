import 'assets/style/reset.css';
import 'assets/style/style.css';
import 'assets/style/responsive.css';

import { QueryClientProvider } from '@tanstack/react-query';

import queryClient from 'utils/queryClient';
import ErrorBoundary from 'components/Pages/ErrorBoundary';
import Router from 'components/Router';

/**
 * Provide a single query cache across page changes.
 *
 * @returns {React.JSX.Element} The application router wrapped in the query provider.
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <Router />
      </ErrorBoundary>
    </QueryClientProvider>
  );
}

export default App;
