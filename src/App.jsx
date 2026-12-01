import { useEffect } from 'react';
import { AuthProvider, useAuth } from './auth.jsx';
import { usePath, go } from './router.jsx';
import { Navbar, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { Login, Register, Reset } from './pages/auth.jsx';
import { Intro, Anatomy, Technique } from './pages/Learn.jsx';
import Practice from './pages/Practice.jsx';
import { Team, Profile } from './pages/Extra.jsx';
import './styles/app.css';

const PROTECTED = ['teknik', 'praktik', 'profil']; // butuh login. Kosongkan untuk membuka semua.
const ROUTES = { '': Home, login: Login, daftar: Register, reset: Reset, pengenalan: Intro, anatomi: Anatomy, teknik: Technique, praktik: Practice, tim: Team, profil: Profile };

function Router() {
  const p = usePath(), { user, ready, notify } = useAuth(), page = ROUTES[p] ? p : '';
  const blocked = ready && PROTECTED.includes(page) && !user;
  useEffect(() => { if (blocked) { notify('Silakan masuk untuk membuka halaman ini.', 'err'); go('login'); } }, [blocked]);
  if (blocked || (!ready && PROTECTED.includes(page))) return null; // tunggu sesi dipulihkan agar tidak terlempar ke login
  const C = ROUTES[page];
  if (page === 'login' || page === 'daftar' || page === 'reset') return <C />;
  return <div className="page"><Navbar /><main className="main"><C /></main><Footer /></div>;
}
export default () => <AuthProvider><Router /></AuthProvider>;