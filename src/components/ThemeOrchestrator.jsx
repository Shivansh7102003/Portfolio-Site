import { lazy, Suspense } from 'react';
import { useThemeData } from '../context/ThemeContext.jsx';
import LoadingScreen from './LoadingScreen.jsx';
import { ErrorBoundary } from './ErrorBoundary.jsx';

const themes = [
  lazy(() => import('../themes/Theme01_NeuralNetwork/index.jsx')),
  lazy(() => import('../themes/Theme02_Terminal/index.jsx')),
  lazy(() => import('../themes/Theme03_Glassmorphism/index.jsx')),
  lazy(() => import('../themes/Theme04_Brutalist/index.jsx')),
  lazy(() => import('../themes/Theme05_Neomorphism/index.jsx')),
  lazy(() => import('../themes/Theme06_Cyberpunk/index.jsx')),
  lazy(() => import('../themes/Theme07_MinimalistZen/index.jsx')),
  lazy(() => import('../themes/Theme08_RetroPixel/index.jsx')),
  lazy(() => import('../themes/Theme09_Blueprint/index.jsx')),
  lazy(() => import('../themes/Theme10_MagazineEditorial/index.jsx')),
  lazy(() => import('../themes/Theme11_SpaceExplorer/index.jsx')),
  lazy(() => import('../themes/Theme12_DataDashboard/index.jsx')),
  lazy(() => import('../themes/Theme13_OrigamiPaper/index.jsx')),
  lazy(() => import('../themes/Theme14_NeonNight/index.jsx')),
  lazy(() => import('../themes/Theme15_VintageTypewriter/index.jsx')),
  lazy(() => import('../themes/Theme16_CircuitBoard/index.jsx')),
  lazy(() => import('../themes/Theme17_GradientMesh/index.jsx')),
  lazy(() => import('../themes/Theme18_SciFiHUD/index.jsx')),
  lazy(() => import('../themes/Theme19_GeometricAbstract/index.jsx')),
  lazy(() => import('../themes/Theme20_NatureOrganic/index.jsx')),
];

const themeNames = [
  'Neural Network', 'Terminal', 'Glassmorphism', 'Brutalist', 'Neomorphism',
  'Cyberpunk', 'Minimalist Zen', 'Retro Pixel', 'Blueprint', 'Magazine Editorial',
  'Space Explorer', 'Data Dashboard', 'Origami Paper', 'Neon Night', 'Vintage Typewriter',
  'Circuit Board', 'Gradient Mesh', 'Sci-Fi HUD', 'Geometric Abstract', 'Nature Organic'
];

export default function ThemeOrchestrator() {
  const { themeIndex, data } = useThemeData();
  const ThemeComponent = themes[themeIndex];

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingScreen />}>
        <ThemeComponent data={data} themeName={themeNames[themeIndex]} themeNumber={themeIndex + 1} />
      </Suspense>
    </ErrorBoundary>
  );
}
