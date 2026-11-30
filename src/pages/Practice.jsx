// PracticeStage: kacapi 3D + kontrol kamera di atas, KacapiRepertoireVisualizer di bawah. Tanpa kuis, tanpa upload, tanpa animasi tangan.
import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Kacapi from '../scene/Kacapi.jsx';
import Stage, { ENVS } from '../scene/Stage.jsx';
import CameraRig, { POVS } from '../scene/CameraRig.jsx';
import KacapiRepertoireVisualizer, { RepertoireControls } from '../components/KacapiRepertoireVisualizer.jsx';
import { RepertoirePlayer } from '../core/player.js';
import { REPERTOIRES } from '../data/repertoires.js';
import cfg from '../config/strings.config.json';
import { setMode } from '../config/modes.js';
import { bus, firePlay, fireScheduled } from '../core/bus.js';
import { audioReady, initAudio, playString, setVolume } from '../audio/engine.js';
import '../styles/stage.css';

const byId = Object.fromEntries(cfg.strings.map((s) => [s.id, s]));

export default function Practice() {
  const [audio, setAudio] = useState(audioReady() ? 'ready' : 'idle'), [pct, setPct] = useState(0);
  const [env, setEnv] = useState('modern'), [pov, setPov] = useState('pemain'), [rk, setRk] = useState(0), [zoom, setZoom] = useState(null), [pan, setPan] = useState(false);
  const [idx, setIdx] = useState(0), [tempo, setTempoS] = useState(80), [state, setState] = useState('stopped'), [show, setShow] = useState(true), [vol, setVol] = useState(0.9);
  const player = useRef(null); if (!player.current) player.current = new RepertoirePlayer((e) => fireScheduled({ id: e.id, hand: e.fingering?.hand, finger: e.fingering?.finger, technique: e.technique }, byId[e.stringNumber], 'pluck'));
  const P = player.current;

  useEffect(() => { setMode('random'); P.onState = setState; P.load(REPERTOIRES[0]); setTempoS(P.tempo); return () => { P.reset(); P.onState = null; }; }, []);
  useEffect(() => { P.load(REPERTOIRES[idx]); setTempoS(P.tempo); }, [idx]);
  const setTempo = (v) => { setTempoS(v); P.setTempo(v); };
  useEffect(() => bus.on((ev) => { if (ev.type === 'pluck' && ev.source !== 'repertoire') playString(ev.stringId, ev.velocity); }), []); // masukan manual -> audio langsung; repertoar dijadwalkan player di jam audio (getaran dan warna di Kacapi.jsx)
  useEffect(() => {
    const by = Object.fromEntries(cfg.strings.map((s) => [s.keyCode, s]));
    const d = (e) => { const s = by[e.code]; if (s && !e.repeat && !/INPUT|SELECT/.test(e.target.tagName)) firePlay(s, 'keyboard'); };
    addEventListener('keydown', d); return () => removeEventListener('keydown', d);
  }, []);
  useEffect(() => { if (audio === 'ready') setVolume(vol); }, [vol, audio]);
  const load = async () => { setAudio('loading'); await initAudio(setPct); setAudio('ready'); };
  const z = (f) => setZoom({ f, n: Date.now() });

  return (
    <div className="pst pst2">
      <div className="stg2">
        <Canvas shadows dpr={[1, 1.75]} camera={{ fov: 40, near: 0.1, far: 300 }}>
          <Suspense fallback={null}><Stage env={env} /><Kacapi /><CameraRig pov={pov} resetKey={rk} zoom={zoom} pan={pan} /></Suspense>
        </Canvas>
        {audio !== 'ready' && <div className="pstart"><button className="pbtn gold big" onClick={load} disabled={audio === 'loading'}>{audio === 'loading' ? `Memuat audio… ${Math.round(pct * 100)}%` : 'Mulai Virtual Kacapi 20'}</button></div>}
        <div className="ptop">
          <div className="pchip"><b>Praktik Virtual</b><span>Klik senar di model atau tekan tombol keyboard. Pilih repertoar di bawah lalu tekan Putar.</span></div>
          <div style={{ display: 'grid', gap: 8, justifyItems: 'end' }}>
            <label className="penv">Environment<select value={env} onChange={(e) => setEnv(e.target.value)}>{Object.entries(ENVS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          </div>
        </div>
        <div className="ppov">
          <div className="pseg" role="group" aria-label="Sudut kamera">{Object.entries(POVS).map(([k, v]) => <button key={k} aria-pressed={pov === k} onClick={() => { setPov(k); setRk((n) => n + 1); }}>{v}</button>)}</div>
        </div>
        <div className="pzoom" role="group" aria-label="Kontrol kamera">
          <button className="pbtn" onClick={() => z(0.8)} aria-label="Zoom in">+</button>
          <button className="pbtn" onClick={() => z(1.25)} aria-label="Zoom out">−</button>
          <button className="pbtn" aria-pressed={pan} onClick={() => setPan(!pan)} title="Klik kanan + seret: geser (aktif) atau putar (nonaktif)" style={pan ? { background: 'var(--gd)', color: '#32175E' } : undefined}>Geser</button>
          <button className="pbtn" onClick={() => setRk((n) => n + 1)}>Reset kamera</button>
        </div>
      </div>
      <div className="pdock2">
        <RepertoireControls player={P} reps={REPERTOIRES} idx={idx} setIdx={setIdx} rep={REPERTOIRES[idx]} tempo={tempo} setTempo={setTempo} state={state} ready={audio === 'ready'} show={show} setShow={setShow} vol={vol} setVol={setVol} />
        <div hidden={!show}><KacapiRepertoireVisualizer player={P} rep={REPERTOIRES[idx]} /></div>
      </div>
    </div>
  );
}
