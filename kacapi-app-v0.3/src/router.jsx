import { useEffect, useState } from 'react';
export const cur = () => location.hash.replace(/^#\/?/, '') || '';
export const usePath = () => { const [p, s] = useState(cur); useEffect(() => { const f = () => { s(cur()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []); return p; };
export const go = (p) => { location.hash = '/' + p; };
export const Link = ({ to, ...r }) => <a href={'#/' + to} {...r} />;
