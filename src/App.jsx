import { AppProvider, useApp } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Catalog from './components/catalog/Catalog';
import Tools from './components/Tools';
import Player from './components/Player';
import Certificates from './components/Certificates';
import Pricing from './components/Pricing';
import Proof from './components/Proof';
import Footer from './components/Footer';
import DialogHost from './components/dialogs/DialogHost';
import ToastHost from './components/ui/ToastHost';
import SmoothScroll from './components/ui/SmoothScroll';
import ScrollProgress from './components/ui/ScrollProgress';
import ScrollRail from './components/ui/ScrollRail';
import ProfilePage from './pages/ProfilePage';

function Home() {
  return (
    <>
      <Hero />
      <Dashboard />
      <Catalog />
      <Tools />
      <Player />
      <Certificates />
      <Pricing />
      <Proof />
      <ScrollRail />
    </>
  );
}

function Shell() {
  const { route } = useApp();
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full">{route === 'profile' ? <ProfilePage /> : <Home />}</div>
      </main>
      <Footer />
      <DialogHost />
      <ToastHost />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Shell />
      </AppProvider>
    </ThemeProvider>
  );
}
