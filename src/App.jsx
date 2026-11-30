import { useEffect } from 'react';
import { AuthProvider, useAuth } from './auth.jsx';
import { usePath, go } from './router.jsx';
import { Navbar, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { Login, Register } from './pages/Auth.jsx';
import { Intro, Anatomy, Technique } from './pages/Learn.jsx';
import Practice from './pages/Practice.jsx';
import { Team, Profile } from './pages/Extra.jsx';
import './styles/app.css';

const PROTECTED = ['teknik', 'praktik', 'profil']; // butuh login (mock). Kosongkan untuk membuka semua.
const ROUTES = { '': Home, login: Login, daftar: Register, pengenalan: Intro, anatomi: Anatomy, teknik: Technique, praktik: Practice, tim: Team, profil: Profile };

function Router() {
  const p = usePath(), { user, notify } = useAuth(), page = ROUTES[p] ? p : '';
  const blocked = PROTECTED.includes(page) && !user;
  useEffect(() => { if (blocked) { notify('Silakan masuk untuk membuka halaman ini.', 'err'); go('login'); } }, [blocked]);
  if (blocked) return null;
  const C = ROUTES[page];
  if (page === 'login' || page === 'daftar') return <C />;
  return <div className="page"><Navbar /><main className="main"><C /></main><Footer /></div>;
}
export default () => <AuthProvider><Router /></AuthProvider>;
