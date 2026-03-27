import { ThemeProvider } from './context/ThemeContext.jsx';
import ThemeOrchestrator from './components/ThemeOrchestrator.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <ThemeOrchestrator />
    </ThemeProvider>
  );
}
