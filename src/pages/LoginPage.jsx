import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

 
export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ email: 'you@company.com', password: 'Enter Password' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw]   = useState(false);

  const handleQuickLogin = async (role) => {
    setForm(DEMO[role]);
    setError('');
    setLoading(true);
    const res = await login(DEMO[role].email, DEMO[role].password);
    setLoading(false);
    if (res.success) navigate('/');
    else setError(res.message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please enter email and password'); return; }
    setError(''); setLoading(true);
    const res = await login(form.email, form.password);
    setLoading(false);
    if (res.success) navigate('/');
    else setError(res.message);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', overflow: 'auto', background: 'var(--cream)', fontFamily: 'Sora, sans-serif' }}>
      {/* LEFT PANEL */}
      <div style={{ flex: '0 0 54%', background: 'linear-gradient(145deg,#1E3D1B 0%,#2D5A27 55%,#3A7A32 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 52px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position:'absolute', width:320, height:320, borderRadius:'50%', background:'rgba(255,255,255,.05)', top:-80, right:-80 }} />
        <div style={{ position:'absolute', width:220, height:220, borderRadius:'50%', background:'rgba(255,255,255,.05)', bottom:-60, left:-60 }} />

        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:48 }}>
          <div style={{ width:46, height:46, background:'rgba(255,255,255,.15)', borderRadius:13, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, border:'1px solid rgba(255,255,255,.2)' }}>🌿</div>
          <div style={{ fontFamily:'Fraunces,serif', fontSize:26, color:'#fff' }}>Leave<em style={{ color:'#A3D977', fontStyle:'italic' }}>Flow</em> Pro</div>
        </div>

        <div style={{ fontFamily:'Fraunces,serif', fontSize:34, color:'#fff', lineHeight:1.25, marginBottom:18, fontWeight:600 }}>
          Smart Leave<br /><em style={{ color:'#A3D977', fontStyle:'italic' }}>Management</em><br />for Modern Teams
        </div>
        <p style={{ fontSize:14, color:'rgba(255,255,255,.72)', lineHeight:1.75, marginBottom:36, maxWidth:360 }}>
          Streamline leave workflows, prevent team conflicts, track balances with carry-forward, and get real-time insights.
        </p>

        {['⚡ Designation-Based Conflict Detection','📅 Limited Carry Forward Policy','🔔 Role-Targeted Notifications','🧑‍💼 3-Role Architecture (Employee · Manager · Admin)','📊 Analytics & Full Audit Log'].map(f => (
          <div key={f} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:11 }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'#A3D977', flexShrink:0 }} />
            <span style={{ fontSize:13, color:'rgba(255,255,255,.85)', fontWeight:500 }}>{f}</span>
          </div>
        ))}

        <div style={{ marginTop:28, display:'flex', gap:10, flexWrap:'wrap' }}>
          {[['👤 Employee','rgba(255,255,255,.12)','#fff'],['👨‍💼 Manager','rgba(163,217,119,.2)','#A3D977'],['🧑‍💼 Admin','rgba(255,200,100,.15)','#FFCA64']].map(([label,bg,color]) => (
            <div key={label} style={{ padding:'6px 14px', borderRadius:20, background:bg, color, fontSize:12, fontWeight:700 }}>{label}</div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 48px' }}>
        <div style={{ width:'100%', maxWidth:420 }}>
          <div style={{ fontFamily:'Fraunces,serif', fontSize:28, color:'var(--s1)', fontWeight:600, marginBottom:6 }}>Welcome back</div>
          <div style={{ fontSize:14, color:'var(--s3)', marginBottom:28 }}>Sign in to your LeaveFlow account</div>

           

          

          {error && (
            <div style={{ background:'var(--red-bg)', border:'1.5px solid #FECACA', borderRadius:9, padding:'10px 14px', fontSize:13, color:'var(--red)', fontWeight:600, marginBottom:14 }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-control" type="email" placeholder="you@company.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} autoComplete="email" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position:'relative' }}>
                <input className="form-control" type={showPw ? 'text' : 'password'} placeholder="Enter your password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} style={{ paddingRight:44 }} autoComplete="current-password" />
                <button type="button" onClick={() => setShowPw(s=>!s)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', fontSize:16, color:'var(--s4)' }}>{showPw ? '🙈' : '👁️'}</button>
              </div>
            </div>
            <button type="submit" disabled={loading} style={{ width:'100%', padding:12, borderRadius:9, background:'var(--forest)', color:'#fff', fontFamily:'Sora,sans-serif', fontSize:14, fontWeight:700, border:'none', cursor:loading?'not-allowed':'pointer', opacity:loading?.7:1, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
              {loading ? <><div className="spinner" style={{ width:18, height:18, border:'2px solid rgba(255,255,255,.4)', borderTopColor:'#fff' }} />Signing in…</> : '🔐 Sign In to LeaveFlow'}
            </button>
          </form>

           

          <p style={{ textAlign:'center', marginTop:20, fontSize:12, color:'var(--s4)' }}>© 2025 LeaveFlow Pro · 3-Role MERN System</p>
        </div>
      </div>
    </div>
  );
}
