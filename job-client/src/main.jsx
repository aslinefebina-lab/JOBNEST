
import React, { useEffect, useState, createContext, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BrowserRouter, Routes, Route, Link, useNavigate, useParams,
  Navigate, useLocation
} from 'react-router-dom';
import {
  BriefcaseBusiness, Search, MapPin, ArrowRight, Building2,
  ShieldCheck, LogOut, Clock3, FileText, Users, UploadCloud,
  Trash2, Heart, ChevronLeft, ChevronRight, LayoutDashboard,
  CheckCircle2, Menu, X, Plus, Edit3, Sparkles, Globe,
  CalendarDays, GraduationCap, TrendingUp, Star, Eye
} from 'lucide-react';
import './index.css';
import { api, token } from './api';

const Auth = createContext(null);
const useAuth = () => useContext(Auth);
const money = n => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const categories = [
  { id: 1, name: 'IT', subtitle: 'Technology & Software', icon: '💻', gradient: 'from-blue-500 to-indigo-600' },
  { id: 2, name: 'Design', subtitle: 'Creative careers', icon: '🎨', gradient: 'from-pink-500 to-rose-500' },
  { id: 3, name: 'Marketing', subtitle: 'Brand & Growth', icon: '📢', gradient: 'from-orange-400 to-amber-500' },
  { id: 4, name: 'Sales', subtitle: 'Business & Sales', icon: '📈', gradient: 'from-emerald-500 to-teal-600' },
  { id: 5, name: 'HR', subtitle: 'People & Culture', icon: '🤝', gradient: 'from-violet-500 to-purple-600' }
];

function Provider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('jobnest_user'));
    } catch {
      return null;
    }
  });

  const login = x => {
    localStorage.setItem('jobnest_token', x.token);
    localStorage.setItem('jobnest_user', JSON.stringify(x.user));
    setUser(x.user);
  };

  const logout = () => {
    api('auth/logout.php', { method: 'POST' }).catch(() => {});
    localStorage.removeItem('jobnest_token');
    localStorage.removeItem('jobnest_user');
    setUser(null);
  };

  return (
    <Auth.Provider value={{ user, login, logout }}>
      {children}
    </Auth.Provider>
  );
}

function Protected({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function Navbar() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-[#14213d]">
          <span className="rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 p-2 text-white shadow-lg">
            <BriefcaseBusiness size={21} />
          </span>
          JOBNEST<span className="text-violet-600">.</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold text-slate-600 md:flex">
          <Link to="/" className="hover:text-violet-600">Home</Link>
          <Link to="/jobs" className="hover:text-violet-600">Find Jobs</Link>
          {user?.role === 'candidate' && <Link to="/applications" className="hover:text-violet-600">My Applications</Link>}
          {user?.role === 'company' && <Link to="/company" className="hover:text-violet-600">Company Dashboard</Link>}
          {user?.role === 'admin' && <Link to="/admin" className="hover:text-violet-600">Admin Panel</Link>}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm font-semibold text-slate-600">Hi, {user.name}</span>
              <button onClick={logout} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold hover:border-red-200 hover:bg-red-50 hover:text-red-600">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100">Login</Link>
              <Link to="/register" className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:shadow-xl">Create account <ArrowRight className="ml-1 inline" size={15} /></Link>
            </div>
          )}
        </div>

        <button className="rounded-lg border p-2 md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-bold">
            <Link onClick={() => setMobileOpen(false)} to="/">Home</Link>
            <Link onClick={() => setMobileOpen(false)} to="/jobs">Find Jobs</Link>
            {user?.role === 'candidate' && <Link onClick={() => setMobileOpen(false)} to="/applications">My Applications</Link>}
            {user?.role === 'company' && <Link onClick={() => setMobileOpen(false)} to="/company">Company Dashboard</Link>}
            {user?.role === 'admin' && <Link onClick={() => setMobileOpen(false)} to="/admin">Admin Panel</Link>}
            {user ? (
              <button onClick={() => { logout(); setMobileOpen(false); }} className="text-left text-red-600">Logout</button>
            ) : (
              <>
                <Link onClick={() => setMobileOpen(false)} to="/login">Login</Link>
                <Link onClick={() => setMobileOpen(false)} to="/register" className="text-violet-700">Create account</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function Shell({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <footer className="mt-20 bg-gradient-to-r from-[#101c35] via-[#1e3261] to-[#39235f] py-12 text-center text-sm text-slate-300">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex items-center justify-center gap-2 text-xl font-black text-white">
            <BriefcaseBusiness /> JOBNEST.
          </div>
          <p className="mt-3">Connecting talent with opportunity.</p>
          <p className="mt-5 text-xs text-slate-400">© 2026 JOBNEST · All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="group block rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-blue-100 text-violet-700">
          <Building2 size={23} />
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{job.job_type}</span>
      </div>

      <h3 className="mt-4 text-lg font-extrabold text-slate-900 group-hover:text-violet-700">{job.title}</h3>
      <p className="mt-1 font-semibold text-slate-500">{job.company_name}</p>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
        <span className="flex items-center gap-1"><MapPin size={14} />{job.location}</span>
        <span className="flex items-center gap-1"><BriefcaseBusiness size={14} />{job.category_name || 'Opportunity'}</span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <b className="text-sm text-slate-800">{money(job.salary_min)} – {money(job.salary_max)}</b>
          <small className="ml-1 text-xs text-slate-400">/ year</small>
        </div>
        <span className="flex items-center gap-1 text-sm font-bold text-violet-700">View <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}

function Home() {
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const result = await api('jobs/list.php');
        setJobs(result.jobs || []);
        setTotal(Number(result.total || 0));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const featuredCompanies = new Set(jobs.map(j => j.company_name).filter(Boolean)).size;

  return (
    <Shell>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#101c35] via-[#193967] to-[#49256d] text-white">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex rounded-full border border-cyan-200/30 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-200">
              ✦ Your future starts here
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight md:text-6xl">
              Find a job that <span className="bg-gradient-to-r from-cyan-300 to-pink-300 bg-clip-text text-transparent">moves you</span> forward.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-blue-100/80">
              Discover meaningful opportunities, connect with growing companies and take the next step in your career.
            </p>

            <form onSubmit={e => { e.preventDefault(); window.location.href = `/jobs?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`; }} className="mt-9 flex flex-col gap-3 rounded-2xl bg-white p-3 text-slate-700 shadow-2xl sm:flex-row">
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search className="shrink-0 text-violet-600" />
                <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Job title or keyword" className="w-full py-3 outline-none" />
              </div>
              <div className="flex flex-1 items-center gap-2 border-slate-200 px-3 sm:border-l">
                <MapPin className="shrink-0 text-pink-600" />
                <input value={location} onChange={e => setLocation(e.target.value)} placeholder="City or location" className="w-full py-3 outline-none" />
              </div>
              <button className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-bold text-white">Search Jobs <ArrowRight className="ml-1 inline" size={16} /></button>
            </form>

            <p className="mt-5 text-sm text-blue-100/70">Popular: Developer · Designer · Marketing · Internship</p>

            <div className="mt-9 flex flex-wrap gap-9">
              <div><b className="text-3xl font-black text-cyan-300">{total}</b><p className="mt-1 text-xs text-blue-100/70">Available jobs</p></div>
              <div><b className="text-3xl font-black text-pink-300">{featuredCompanies}</b><p className="mt-1 text-xs text-blue-100/70">Employers in latest listings</p></div>
              <div><b className="text-3xl font-black text-violet-300">{categories.length}</b><p className="mt-1 text-xs text-blue-100/70">Career categories</p></div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="flex items-center justify-between">
                <div><p className="font-bold">Discover opportunities</p><p className="mt-1 text-xs text-blue-100/70">Recently listed positions</p></div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-2 text-xs font-bold text-emerald-300">● Live listings</span>
              </div>

              <div className="mt-7 space-y-3">
                {loading && <p className="p-8 text-center text-sm text-blue-100">Loading opportunities...</p>}
                {!loading && jobs.slice(0, 3).map((job, index) => (
                  <Link key={job.id} to={`/jobs/${job.id}`} className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-800 transition hover:-translate-y-1 hover:shadow-xl">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${index === 0 ? 'bg-blue-600' : index === 1 ? 'bg-pink-500' : 'bg-violet-600'}`}>
                      <BriefcaseBusiness size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <b className="block truncate">{job.title}</b>
                      <p className="truncate text-xs text-slate-500">{job.company_name} · {job.location}</p>
                      <span className="mt-2 inline-block rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">{job.job_type}</span>
                    </div>
                    <ArrowRight size={18} className="text-violet-600" />
                  </Link>
                ))}
                {!loading && !jobs.length && <p className="rounded-xl bg-white/10 p-8 text-center text-sm text-blue-100">No active jobs available.</p>}
                {error && <p className="rounded-xl bg-red-400/20 p-4 text-sm text-white">{error}</p>}
              </div>

              <Link to="/jobs" className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 py-3 text-sm font-bold text-white hover:bg-white/20">
                Explore all opportunities <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="text-center">
          <p className="text-xs font-black uppercase tracking-[.25em] text-violet-600">Explore by interest</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">Find your career category</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-500">Explore opportunities across industries and discover where your skills can take you.</p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map(c => (
            <Link key={c.id} to={`/jobs?category=${c.id}`} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.gradient} text-2xl text-white shadow-lg transition group-hover:scale-110`}>{c.icon}</div>
              <h3 className="mt-5 font-extrabold text-slate-900">{c.name}</h3>
              <p className="mt-2 text-xs text-slate-500">{c.subtitle}</p>
              <div className="mt-4 flex items-center gap-2 text-sm font-bold text-violet-700">Explore jobs <ArrowRight size={15} /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="font-bold uppercase tracking-widest text-pink-600">Fresh opportunities</p><h2 className="mt-2 text-3xl font-black text-slate-900">Latest job openings</h2><p className="mt-2 text-slate-500">Explore the newest opportunities listed on JOBNEST.</p></div>
            <Link to="/jobs" className="font-bold text-violet-700">View all jobs <ArrowRight className="ml-1 inline" size={16} /></Link>
          </div>

          {loading ? <p className="mt-8 rounded-2xl bg-white p-10 text-center text-slate-500">Loading opportunities...</p> :
            jobs.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{jobs.slice(0, 6).map(job => <JobCard key={job.id} job={job} />)}</div> :
            <p className="mt-8 rounded-2xl bg-white p-10 text-center text-slate-500">No jobs are currently available.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 rounded-[2rem] border border-violet-100 bg-gradient-to-br from-white via-blue-50 to-violet-100 p-8 md:grid-cols-[.9fr_1.1fr] md:p-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[.22em] text-violet-700">A better career journey</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 md:text-4xl">Your next opportunity deserves a better starting point.</h2>
            <p className="mt-4 leading-7 text-slate-600">Find roles, connect with employers, submit applications and follow your career journey from one convenient platform.</p>
            <Link to="/jobs" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 font-bold text-white shadow-lg">Explore opportunities <ArrowRight size={17} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [Search, 'Find your fit', 'Search roles by keyword, location, category and job type.', 'bg-blue-50 text-blue-600'],
              [FileText, 'Apply with confidence', 'Maintain your profile and upload your PDF resume.', 'bg-emerald-50 text-emerald-600'],
              [ShieldCheck, 'Track your journey', 'Follow your application status from your dashboard.', 'bg-violet-50 text-violet-600'],
              [Building2, 'For growing teams', 'Companies can publish openings and manage applicants.', 'bg-orange-50 text-orange-600']
            ].map(([Icon, title, desc, color]) => (
              <div key={title} className="rounded-2xl border border-white bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}><Icon size={22} /></div>
                <h3 className="mt-4 font-extrabold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Jobs() {
  const params = new URLSearchParams(useLocation().search);
  const [filters, setFilters] = useState({
    keyword: params.get('keyword') || '',
    location: params.get('location') || '',
    category: params.get('category') || '',
    type: params.get('type') || ''
  });
  const [data, setData] = useState({ jobs: [], total: 0, pages: 1 });
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function load(p = 1, currentFilters = filters) {
    setBusy(true);
    setError('');
    try {
      const q = new URLSearchParams({
        keyword: currentFilters.keyword,
        location: currentFilters.location,
        category: currentFilters.category,
        type: currentFilters.type,
        page: String(p)
      });
      setData(await api(`jobs/list.php?${q.toString()}`));
      setPage(p);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    load(1);
  }, []);

  function update(k, v) {
    setFilters(old => ({ ...old, [k]: v }));
  }

  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-5 py-12">
        <p className="font-bold uppercase tracking-widest text-violet-700">Explore opportunities</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Find your next role</h1>
        <p className="mt-3 text-slate-500">Discover opportunities that match your interests and experience.</p>

        <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-4">
          <input className="rounded-xl border p-3" placeholder="Keyword or job title" value={filters.keyword} onChange={e => update('keyword', e.target.value)} />
          <input className="rounded-xl border p-3" placeholder="City or location" value={filters.location} onChange={e => update('location', e.target.value)} />
          <select className="rounded-xl border p-3" value={filters.category} onChange={e => update('category', e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select className="rounded-xl border p-3" value={filters.type} onChange={e => update('type', e.target.value)}>
            <option value="">All job types</option>
            {['Full-time', 'Part-time', 'Internship'].map(x => <option key={x} value={x}>{x}</option>)}
          </select>
          <button onClick={() => load(1, filters)} className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 p-3 font-bold text-white shadow-lg md:col-span-4">Apply filters <Search className="ml-2 inline" size={17} /></button>
        </div>

        <div className="mt-8 flex justify-between">
          <b className="text-slate-800">{data.total || 0} opportunities found</b>
          <span className="text-sm text-slate-500">Page {page} of {data.pages || 1}</span>
        </div>

        {error && <p className="mt-5 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
        {busy ? <p className="py-12 text-center text-slate-500">Loading jobs...</p> :
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{(data.jobs || []).map(j => <JobCard key={j.id} job={j} />)}</div>}

        {!busy && !error && !data.jobs?.length && <p className="py-16 text-center text-slate-500">No jobs found. Try different filters.</p>}

        <div className="mt-8 flex justify-center gap-3">
          <button disabled={page <= 1 || busy} onClick={() => load(page - 1)} className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40">Previous</button>
          <button disabled={page >= (data.pages || 1) || busy} onClick={() => load(page + 1)} className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40">Next</button>
        </div>
      </main>
    </Shell>
  );
}

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="mx-auto max-w-md px-5 py-14">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 text-violet-700"><BriefcaseBusiness size={28} /></div>
        <h1 className="mt-5 text-center text-3xl font-black">{title}</h1>
        <p className="mb-7 mt-2 text-center text-sm text-slate-500">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

function Field({ label, value, set, type = 'text', required = true }) {
  return (
    <label className="block text-sm font-bold text-slate-700">
      {label}
      <input required={required} type={type} value={value ?? ''} onChange={e => set(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal outline-none focus:border-violet-500" />
    </label>
  );
}

function Error({ children }) {
  return <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{children}</p>;
}

function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const x = await api('auth/login.php', { method: 'POST', data: { email, password } });
      login(x);
      nav(x.user.role === 'admin' ? '/admin' : x.user.role === 'company' ? '/company' : '/');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell>
      <AuthLayout title="Welcome back" subtitle="Sign in to continue your career journey">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Email" value={email} set={setEmail} type="email" />
          <Field label="Password" value={password} set={setPassword} type="password" />
          {error && <Error>{error}</Error>}
          <button disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 font-bold text-white disabled:opacity-50">{busy ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">New to JOBNEST? <Link className="font-bold text-violet-700" to="/register">Create account</Link></p>
      </AuthLayout>
    </Shell>
  );
}

function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate', company_name: '', location: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const x = await api('auth/register.php', { method: 'POST', data: form });
      alert(x.message || 'Account created successfully.');
      nav('/login');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell>
      <AuthLayout title="Create your account" subtitle="Join JOBNEST and discover new opportunities">
        <form onSubmit={submit} className="space-y-3">
          <Field label="Full name" value={form.name} set={v => set('name', v)} />
          <Field label="Email" type="email" value={form.email} set={v => set('email', v)} />
          <Field label="Password (min 6 characters)" type="password" value={form.password} set={v => set('password', v)} />
          <label className="block text-sm font-bold">I am registering as
            <select className="mt-1 w-full rounded-xl border p-3" value={form.role} onChange={e => set('role', e.target.value)}>
              <option value="candidate">Candidate</option>
              <option value="company">Company</option>
            </select>
          </label>
          {form.role === 'company' && <>
            <Field label="Company name" value={form.company_name} set={v => set('company_name', v)} />
            <Field label="Company location" value={form.location} set={v => set('location', v)} />
          </>}
          {error && <Error>{error}</Error>}
          <button disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 font-bold text-white disabled:opacity-50">{busy ? 'Creating account...' : 'Create account'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">Already registered? <Link className="font-bold text-violet-700" to="/login">Sign in</Link></p>
      </AuthLayout>
    </Shell>
  );
}

function Detail() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [job, setJob] = useState(null);
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api(`jobs/get.php?id=${id}`).then(setJob).catch(e => setMsg(e.message));
  }, [id]);

  async function apply() {
    if (!user) { nav('/login'); return; }
    if (user.role !== 'candidate') { setMsg('Only candidate accounts can apply for jobs.'); return; }
    if (!token()) { setMsg('Your session has expired. Please sign in again.'); nav('/login'); return; }

    setBusy(true);
    setMsg('');
    try {
      const x = await api('applications/apply.php', { method: 'POST', data: { job_id: Number(id), cover_note: note } });
      setMsg(x.message || 'Application submitted successfully.');
    } catch (e) {
      setMsg(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (!job) return <Shell><div className="mx-auto max-w-3xl px-5 py-24 text-center text-slate-600">{msg || 'Loading job...'}</div></Shell>;

  const expired = job.last_date && job.last_date < new Date().toISOString().slice(0, 10);

  return (
    <Shell>
      <main className="mx-auto max-w-4xl px-5 py-12">
        <Link to="/jobs" className="font-bold text-violet-700">← Back to jobs</Link>
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="bg-gradient-to-br from-[#101c35] via-[#203d70] to-violet-800 p-8 text-white md:p-10">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{job.job_type}</span>
            <h1 className="mt-5 text-3xl font-black md:text-4xl">{job.title}</h1>
            <p className="mt-2 text-lg text-blue-100">{job.company_name}</p>
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-blue-100">
              <span><MapPin className="mr-1 inline" size={16} />{job.location}</span>
              <span>{money(job.salary_min)} – {money(job.salary_max)}</span>
              <span>Apply by {job.last_date}</span>
            </div>
          </div>

          <div className="p-8 md:p-10">
            <h2 className="text-xl font-black">About this opportunity</h2>
            <p className="mt-3 whitespace-pre-wrap leading-8 text-slate-600">{job.description}</p>

            <div className="mt-9 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-xl font-black">Apply for this position</h3>
              <p className="mt-1 text-sm text-slate-500">A candidate account and uploaded PDF resume are required.</p>
              <label className="mt-5 block text-sm font-bold text-slate-700">Cover note <span className="font-normal text-slate-400">(optional, max 2,000 characters)</span>
                <textarea maxLength={2000} value={note} onChange={e => setNote(e.target.value)} placeholder="Briefly explain why you're a good fit..." className="mt-2 min-h-28 w-full rounded-xl border border-slate-200 bg-white p-3" />
              </label>
              <div className="mt-2 text-right text-xs text-slate-400">{note.length}/2000</div>

              {msg && <p role="status" className={`mt-4 rounded-xl p-3 text-sm font-semibold ${/success/i.test(msg) ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>{msg}</p>}

              <div className="mt-5 flex flex-wrap gap-3">
                {!user ? <button onClick={() => nav('/login')} className="rounded-xl bg-violet-700 px-6 py-3 font-bold text-white">Sign in to apply</button> :
                  user.role === 'candidate' ? <>
                    <button disabled={busy || expired} onClick={apply} className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-bold text-white disabled:opacity-50">{busy ? 'Submitting...' : expired ? 'Applications closed' : 'Submit application'}</button>
                    <Link to="/profile" className="rounded-xl border border-slate-300 px-5 py-3 font-bold">View profile / upload resume</Link>
                  </> : <p className="rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">Only candidate accounts can apply.</p>}
              </div>
              {expired && <p className="mt-3 text-sm text-red-600">The application deadline has passed.</p>}
            </div>
          </div>
        </div>
      </main>
    </Shell>
  );
}

function Applications() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('applications/mine.php').then(setRows).catch(e => setError(e.message));
  }, []);

  return (
    <Shell>
      <main className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-3xl font-black">My applications</h1>
        <p className="mt-2 text-slate-500">Follow every step of your application journey.</p>
        {error && <Error>{error}</Error>}
        <div className="mt-7 space-y-3">
          {rows.map(r => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-5">
              <div><b className="text-lg">{r.title}</b><p className="text-sm text-slate-500">{r.company_name} · {r.location}</p><p className="mt-1 text-xs text-slate-400">Applied {r.applied_at}</p></div>
              <span className={`rounded-full px-4 py-2 text-sm font-bold ${r.status === 'Hired' ? 'bg-emerald-100 text-emerald-700' : r.status === 'Rejected' ? 'bg-red-100 text-red-700' : r.status === 'Shortlisted' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{r.status}</span>
            </div>
          ))}
        </div>
        {!rows.length && !error && <p className="mt-8 rounded-xl bg-white p-8 text-center text-slate-500">No applications yet.</p>}
      </main>
    </Shell>
  );
}

function Profile() {
  const [form, setForm] = useState({ phone: '', skills: '', experience_years: 0 });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('candidate/profile.php').then(x => setForm(x)).catch(e => setMsg(e.message));
  }, []);

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const x = await api('candidate/profile.php', { method: 'POST', data: form });
      setMsg(x.message || 'Profile saved.');
    } catch (e) {
      setMsg(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setMsg('Please select a PDF resume.');
      e.target.value = '';
      return;
    }
    const fd = new FormData();
    fd.append('resume', file);
    try {
      const x = await api('candidate/upload-resume.php', { method: 'POST', form: fd });
      setMsg(x.message || 'Resume uploaded.');
    } catch (e) {
      setMsg(e.message);
    }
  }

  return (
    <Shell>
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="text-3xl font-black">Candidate profile</h1>
        <p className="mt-2 text-slate-500">Keep your details and resume updated.</p>
        <form onSubmit={save} className="mt-7 space-y-4 rounded-2xl border bg-white p-7">
          <Field label="Phone" value={form.phone || ''} set={v => setForm({ ...form, phone: v })} />
          <label className="block text-sm font-bold">Skills
            <textarea value={form.skills || ''} onChange={e => setForm({ ...form, skills: e.target.value })} className="mt-1 w-full rounded-xl border p-3" />
          </label>
          <Field label="Years of experience" type="number" value={form.experience_years ?? 0} set={v => setForm({ ...form, experience_years: v })} />
          <button disabled={busy} className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-bold text-white">{busy ? 'Saving...' : 'Save profile'}</button>
        </form>
        <div className="mt-5 rounded-2xl border bg-white p-7">
          <h2 className="font-black">Upload resume (PDF, max 2 MB)</h2>
          <input type="file" accept="application/pdf,.pdf" onChange={upload} className="mt-4 block w-full text-sm" />
        </div>
        {msg && <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-700">{msg}</p>}
      </main>
    </Shell>
  );
}

function Company() {
  const { user } = useAuth();

  const [status, setStatus] = useState('');
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: '', category_id: 1, description: '', location: '', job_type: 'Full-time', salary_min: 0, salary_max: 0, last_date: '' });
  const [apps, setApps] = useState([]);
  const [selected, setSelected] = useState(null);

  async function load() {
    try {
      setJobs(await api('jobs/mine.php'));
      setStatus('');
    } catch (e) {
      setStatus(e.message);
    }
  }

  useEffect(() => {
    if (user?.status !== 'pending') load();
  }, []);

  if (user?.status === 'pending') {
    return (
      <Shell>
        <main className="mx-auto max-w-2xl px-5 py-24 text-center">
          <Clock3 size={40} className="mx-auto text-amber-600" />
          <h1 className="mt-6 text-3xl font-black">Waiting for admin approval</h1>
          <p className="mt-3 leading-7 text-slate-500">Your company account is under review. Job posting and applicant management will become available after an administrator approves your company.</p>
        </main>
      </Shell>
    );
  }

  async function create(e) {
    e.preventDefault();
    try {
      await api('jobs/create.php', { method: 'POST', data: form });
      setStatus('Job posted successfully.');
      setForm({ ...form, title: '', description: '' });
      load();
    } catch (e) {
      setStatus(e.message);
    }
  }

  async function applicants(id) {
    setSelected(id);
    try {
      setApps(await api(`applications/for-job.php?job_id=${id}`));
    } catch (e) {
      setStatus(e.message);
    }
  }

  async function change(id, s) {
    try {
      await api('applications/status.php', { method: 'POST', data: { id, status: s } });
      applicants(selected);
    } catch (e) {
      setStatus(e.message);
    }
  }

  async function del(id) {
    if (!confirm('Delete this job?')) return;
    try {
      await api('jobs/delete.php', { method: 'POST', data: { id } });
      load();
    } catch (e) {
      setStatus(e.message);
    }
  }

  async function downloadResume(id) {
    try {
      const response = await fetch(`http://localhost/job-api/applications/resume.php?id=${id}`, { headers: { Authorization: `Bearer ${token()}` } });
      if (!response.ok) throw new Error('Unable to download resume.');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume.pdf';
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setStatus(e.message);
    }
  }

  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-5 py-10">
        <p className="font-bold uppercase tracking-widest text-violet-700">Company workspace</p>
        <h1 className="mt-1 text-3xl font-black">Welcome, {user.name}</h1>
        {status && <p className="mt-4 rounded-xl bg-blue-50 p-3 text-blue-800">{status}</p>}

        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border bg-white p-6">
            <h2 className="text-xl font-black">Post a new job</h2>
            <form onSubmit={create} className="mt-4 grid gap-3 sm:grid-cols-2">
              <input required placeholder="Job title" className="rounded-lg border p-3 sm:col-span-2" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <select className="rounded-lg border p-3" value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
              <select className="rounded-lg border p-3" value={form.job_type} onChange={e => setForm({ ...form, job_type: e.target.value })}>{['Full-time', 'Part-time', 'Internship'].map(x => <option key={x}>{x}</option>)}</select>
              <input required placeholder="Location" className="rounded-lg border p-3" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              <input required type="date" className="rounded-lg border p-3" value={form.last_date} onChange={e => setForm({ ...form, last_date: e.target.value })} />
              <input required type="number" min="0" placeholder="Minimum salary" className="rounded-lg border p-3" value={form.salary_min} onChange={e => setForm({ ...form, salary_min: e.target.value })} />
              <input required type="number" min="0" placeholder="Maximum salary" className="rounded-lg border p-3" value={form.salary_max} onChange={e => setForm({ ...form, salary_max: e.target.value })} />
              <textarea required placeholder="Job description" className="min-h-24 rounded-lg border p-3 sm:col-span-2" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              <button className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 p-3 font-bold text-white sm:col-span-2">Publish job</button>
            </form>
          </section>

          <section className="rounded-2xl border bg-white p-6">
            <h2 className="text-xl font-black">Your job listings</h2>
            <div className="mt-4 space-y-3">
              {jobs.map(j => (
                <div className="rounded-xl border p-4" key={j.id}>
                  <div className="flex justify-between gap-2">
                    <div><b>{j.title}</b><p className="text-xs text-slate-500">{j.job_type} · {j.location} · {j.applicants} applicants</p></div>
                    <button onClick={() => del(j.id)} className="text-red-600"><Trash2 size={18} /></button>
                  </div>
                  <button onClick={() => applicants(j.id)} className="mt-3 text-sm font-bold text-violet-700">View applicants →</button>
                </div>
              ))}
              {!jobs.length && <p className="text-sm text-slate-500">No jobs posted yet.</p>}
            </div>
          </section>
        </div>

        {selected && (
          <section className="mt-7 rounded-2xl border bg-white p-6">
            <div className="flex justify-between"><h2 className="text-xl font-black">Applicants</h2><button onClick={() => setSelected(null)}>Close</button></div>
            <div className="mt-4 space-y-3">
              {apps.map(a => (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4" key={a.id}>
                  <div><b>{a.name}</b><p className="text-sm text-slate-500">{a.email} · {a.skills || 'Skills not added'} · {a.experience_years} years</p></div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => downloadResume(a.id)} className="rounded-lg border px-3 py-2 text-sm">Resume</button>
                    <select value={a.status} onChange={e => change(a.id, e.target.value)} className="rounded-lg border px-2 py-2 text-sm">{['Applied', 'Shortlisted', 'Rejected', 'Hired'].map(x => <option key={x}>{x}</option>)}</select>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </Shell>
  );
}

function Admin() {
  const [stats, setStats] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');

  async function load() {
    try {
      const [s, c, ca, j] = await Promise.all([
        api('admin/stats.php'), api('admin/companies.php'),
        api('admin/candidates.php'), api('admin/jobs.php')
      ]);
      setStats(s);
      setCompanies(c);
      setCandidates(ca);
      setJobs(j);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function status(user_id, statusValue) {
    try {
      await api('admin/company-status.php', { method: 'POST', data: { user_id, status: statusValue } });
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function del(id) {
    if (!confirm('Permanently delete this job?')) return;
    try {
      await api('jobs/delete.php', { method: 'POST', data: { id } });
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-5 py-10">
        <p className="font-bold uppercase tracking-widest text-violet-700">Control centre</p>
        <h1 className="mt-1 text-3xl font-black">Admin dashboard</h1>
        {error && <Error>{error}</Error>}

        <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[['Total jobs', stats?.jobs, BriefcaseBusiness, 'from-blue-500 to-indigo-600'], ['Companies', stats?.companies, Building2, 'from-pink-500 to-rose-500'], ['Candidates', stats?.candidates, Users, 'from-emerald-500 to-teal-600'], ['Applications', stats?.applications, FileText, 'from-violet-500 to-purple-600']].map(([t, n, Icon, color]) => (
            <div key={t} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className={`inline-flex rounded-xl bg-gradient-to-br ${color} p-3 text-white`}><Icon /></div>
              <p className="mt-4 text-sm text-slate-500">{t}</p>
              <b className="text-3xl">{n ?? '—'}</b>
            </div>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-black">Company approvals</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b text-slate-500"><th className="p-3">Company</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {companies.map(c => (
                  <tr className="border-b" key={c.id}>
                    <td className="p-3 font-bold">{c.company_name}</td><td>{c.email}</td><td><span className="rounded-full bg-slate-100 px-3 py-1">{c.status}</span></td>
                    <td className="flex gap-2 py-3">
                      <button onClick={() => status(c.user_id, 'active')} className="rounded-lg bg-emerald-100 px-3 py-2 font-bold text-emerald-800">Approve</button>
                      <button onClick={() => status(c.user_id, c.status === 'blocked' ? 'active' : 'blocked')} className="rounded-lg bg-red-50 px-3 py-2 font-bold text-red-700">{c.status === 'blocked' ? 'Unblock' : 'Block'}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-7 rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-black">Manage jobs</h2>
          <div className="mt-4 space-y-2">
            {jobs.map(j => (
              <div className="flex items-center justify-between gap-3 border-b py-3" key={j.id}>
                <div><b>{j.title}</b><p className="text-xs text-slate-500">{j.company_name} · {j.location}</p></div>
                <button onClick={() => del(j.id)} className="rounded-lg bg-red-50 p-2 text-red-700"><Trash2 size={17} /></button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-black">Registered candidates</h2>
          {candidates.map(c => (
            <div key={c.id} className="flex flex-wrap justify-between gap-2 border-b py-3 text-sm">
              <b>{c.name}</b><span className="text-slate-500">{c.email} · {c.skills || 'No skills added'}</span>
            </div>
          ))}
        </section>
      </main>
    </Shell>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<Detail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/applications" element={<Protected roles={['candidate']}><Applications /></Protected>} />
      <Route path="/profile" element={<Protected roles={['candidate']}><Profile /></Protected>} />
      <Route path="/company" element={<Protected roles={['company']}><Company /></Protected>} />
      <Route path="/admin" element={<Protected roles={['admin']}><Admin /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Root() {
  return (
    <BrowserRouter>
      <Provider>
        <App />
      </Provider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<Root />);
