import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const seedJobs = [
  { id: 1, company: 'Capital One', role: 'Senior Manager, Cyber Risk & Analysis', location: 'McLean, VA', mode: 'Hybrid', pay: '$200,700–$229,100', band: '150-250', match: 91, confidence: 'Verified JD', source: 'Official career portal', date: '2 days ago', industry: 'Banking', clearance: 'None stated', status: 'Review', resume: 'Cyber Risk & Consulting', notes: 'Controls governance, risk analysis, cloud and cross-functional remediation.', referral: false },
  { id: 2, company: 'Anthropic', role: 'Supplier Security & Assurance, Security GRC', location: 'Remote US / San Francisco, CA', mode: 'Remote', pay: '$255,000–$270,000', band: '250+', match: 85, confidence: 'Verified JD', source: 'Official career portal', date: '3 days ago', industry: 'Technology / AI', clearance: 'None stated', status: 'Shortlist', resume: 'Cyber Risk & Consulting', notes: 'End-to-end supplier assessments, residual risk and remediation.', referral: false },
  { id: 3, company: 'CrowdStrike', role: 'Sr. Strategic Advisory Services Consultant', location: 'Remote US', mode: 'Remote', pay: '$115,000–$160,000', band: '100-150', match: 79, confidence: 'Indexed JD', source: 'Official ATS', date: '1 day ago', industry: 'Cybersecurity', clearance: 'None stated', status: 'Review', resume: 'Cyber Risk & Consulting', notes: 'Executive advisory, security-program maturity and risk strategy.', referral: false },
  { id: 4, company: 'Micron Technology', role: 'Cyber Security Compliance Liaison', location: 'Boise, ID', mode: 'On-site', pay: 'Not disclosed', band: 'unknown', match: 87, confidence: 'Needs recheck', source: 'Imported lead', date: '6 days ago', industry: 'Technology', clearance: 'None stated', status: 'Review', resume: 'Compliance & Assurance', notes: 'Referral opportunity. Audit/compliance evidence and remediation governance.', referral: true },
  { id: 5, company: 'Booz Allen Hamilton', role: 'Enterprise Cybersecurity Vulnerability Analyst, Senior', location: 'McLean, VA', mode: 'Hybrid', pay: 'Not disclosed', band: 'unknown', match: 88, confidence: 'Verified JD', source: 'Official ATS', date: '4 days ago', industry: 'Consulting / Government', clearance: 'Ability to obtain', status: 'Applied', resume: 'Vulnerability & Exposure', notes: 'VM operations, risk prioritization and enterprise remediation.', referral: false },
  { id: 6, company: 'Charlie Health', role: 'Senior Corporate Security Engineer', location: 'Remote US', mode: 'Remote', pay: '$180,000–$240,000', band: '150-250', match: 78, confidence: 'Indexed JD', source: 'Official career portal', date: '5 days ago', industry: 'Healthcare', clearance: 'None stated', status: 'Recruiter', resume: 'Cloud Security & Architecture', notes: 'Corporate security architecture, IAM, SaaS and cloud controls.', referral: false },
]

const keywords = ['Cloud Security', 'Security Engineer', 'GRC', 'Compliance', 'Vulnerability Management', 'AI Security']
const industries = ['All industries', 'Technology / AI', 'Cybersecurity', 'Banking', 'Finance', 'Healthcare', 'Consulting / Government', 'Energy', 'Communications']
const stages = ['Review', 'Shortlist', 'Applied', 'Recruiter', 'Interview ready', 'Interviews', 'Offer', 'Rejected', 'Archived']

function App() {
  const [jobs, setJobs] = useState(seedJobs)
  const [selected, setSelected] = useState(seedJobs[0])
  const [query, setQuery] = useState('')
  const [modes, setModes] = useState(['Remote', 'Hybrid'])
  const [bands, setBands] = useState(['150-250', '250+'])
  const [includeUnknown, setIncludeUnknown] = useState(true)
  const [industry, setIndustry] = useState('All industries')
  const [clearance, setClearance] = useState('All')
  const [dateRange, setDateRange] = useState('Past 30 days')
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => jobs.filter((job) => {
    const text = `${job.company} ${job.role} ${job.location} ${job.industry}`.toLowerCase()
    const matchQuery = !query || text.includes(query.toLowerCase())
    const matchMode = modes.length === 0 || modes.includes(job.mode)
    const matchBand = bands.length === 0 || bands.includes(job.band) || (includeUnknown && job.band === 'unknown')
    const matchIndustry = industry === 'All industries' || job.industry === industry
    const matchClearance = clearance === 'All' || (clearance === 'No active clearance' && job.clearance !== 'Active required') || job.clearance === clearance
    return matchQuery && matchMode && matchBand && matchIndustry && matchClearance
  }), [jobs, query, modes, bands, includeUnknown, industry, clearance])

  function toggle(list, setList, value) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])
  }

  function move(job, status) {
    setJobs((all) => all.map((item) => item.id === job.id ? { ...item, status } : item))
    setSelected((current) => current.id === job.id ? { ...current, status } : current)
    setNotice(`${job.company} moved to ${status}.`)
  }

  function refresh() {
    setNotice('Refresh queued. The production worker will capture new postings and mark closed sources for review.')
  }

  const pipeline = stages.slice(0, 7).map((stage) => ({ stage, count: jobs.filter((job) => job.status === stage).length }))

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">◈</span><span>SignalHire</span></div>
      <p className="brand-caption">Private career intelligence</p>
      <nav>
        {['Dashboard', 'Discover', 'Shortlist', 'Pipeline', 'Sources', 'Profile'].map((item, index) => <button className={index === 0 ? 'nav-item active' : 'nav-item'} key={item}>{item}</button>)}
      </nav>
      <div className="sidebar-foot">Private workspace<br /><span>Jobs are never submitted automatically.</span></div>
    </aside>
    <main>
      <header className="topbar">
        <div><h1>Cybersecurity opportunities</h1><p>Evidence-led search, scoring, and application tracking.</p></div>
        <div className="refresh"><span className="live-dot" /> Last refreshed today, 10:24 AM <button onClick={refresh}>↻ Refresh now</button></div>
      </header>
      {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')}>×</button></div>}
      <section className="filters" aria-label="Job filters">
        <div className="query-row"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search roles, skills, companies, or locations" /><div className="keyword-row">{keywords.map((keyword) => <button key={keyword} onClick={() => setQuery(keyword)}>{keyword}</button>)}</div></div>
        <div className="filter-grid">
          <fieldset><legend>Work model</legend><div className="segmented">{['Remote', 'Hybrid', 'On-site'].map((mode) => <button className={modes.includes(mode) ? 'selected' : ''} onClick={() => toggle(modes, setModes, mode)} key={mode}>{mode}</button>)}</div></fieldset>
          <label>Employment type<select defaultValue="Full-time"><option>Full-time</option><option>Contract</option><option>Part-time</option><option>Any</option></select></label>
          <label>Clearance<select value={clearance} onChange={(event) => setClearance(event.target.value)}><option>All</option><option>No active clearance</option><option>Ability to obtain</option><option>Active required</option></select></label>
          <label>Industry<select value={industry} onChange={(event) => setIndustry(event.target.value)}>{industries.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Date posted<select value={dateRange} onChange={(event) => setDateRange(event.target.value)}><option>Last 24 hours</option><option>Past 7 days</option><option>Past 14 days</option><option>Past 30 days</option></select></label>
        </div>
        <div className="salary-row"><span>Salary bands (base USD)</span><div className="segmented salary">{[['50-100', '$50–100k'], ['100-150', '$100–150k'], ['150-250', '$150–250k'], ['250+', '$250k+']].map(([value, label]) => <button className={bands.includes(value) ? 'selected' : ''} onClick={() => toggle(bands, setBands, value)} key={value}>{label}</button>)}</div><label className="toggle"><input type="checkbox" checked={includeUnknown} onChange={() => setIncludeUnknown(!includeUnknown)} /> Include unknown salary</label></div>
        <div className="location-rule">Current scope: Remote US, or DMV hybrid/on-site. Production search adds city/state/ZIP radius and saved searches.</div>
      </section>
      <section className="workspace">
        <div className="results">
          <div className="section-heading"><div><h2>{filtered.length} matching opportunities</h2><p>{dateRange} · selected salary bands and unknown-salary policy applied</p></div><button className="outline" onClick={() => { setQuery(''); setModes([]); setBands([]); setIndustry('All industries'); setClearance('All') }}>Clear filters</button></div>
          <div className="job-table" role="table">
            <div className="job-row header" role="row"><span>Company & role</span><span>Location</span><span>Salary</span><span>Match</span><span>Evidence</span><span>Status</span></div>
            {filtered.map((job) => <button className={`job-row ${selected.id === job.id ? 'focused' : ''}`} role="row" onClick={() => setSelected(job)} key={job.id}>
              <span><strong>{job.company}</strong><small>{job.role}</small></span><span>{job.location}<small>{job.mode}</small></span><span>{job.pay}</span><span><b>{job.match}%</b><i><em style={{ width: `${job.match}%` }} /></i></span><span><mark className={job.confidence === 'Verified JD' ? 'verified' : ''}>{job.confidence}</mark><small>{job.source}</small></span><span className="status-cell">{job.status}{job.referral && <small>Referral</small>}</span>
            </button>)}
          </div>
        </div>
        <aside className="detail-panel">
          <div className="detail-top"><span>{selected.company}</span><button onClick={() => move(selected, 'Archived')} aria-label="Archive job">×</button></div>
          <h2>{selected.role}</h2><p>{selected.location} · {selected.mode}</p><div className="detail-meta"><span>{selected.pay}</span><span>{selected.industry}</span><span>{selected.date}</span></div>
          <div className="detail-actions"><button className="primary" onClick={() => setNotice('Source opening is configured once the live source connector is enabled.')}>View source ↗</button><button className="outline" onClick={() => move(selected, 'Shortlist')}>Save shortlist</button></div>
          <section><h3>Why it fits</h3><p>{selected.notes}</p><div className="skill-tags"><span>Risk management</span><span>Cloud controls</span><span>NIST / ISO</span><span>Stakeholder advisory</span></div></section>
          <section className="recommendation"><h3>Resume recommendation</h3><strong>{selected.resume}</strong><p>Use only approved evidence; tailor terminology to the reviewed job description.</p></section>
          <section><h3>Move through pipeline</h3><div className="stage-grid">{stages.map((stage) => <button className={selected.status === stage ? 'selected' : ''} onClick={() => move(selected, stage)} key={stage}>{stage}</button>)}</div></section>
          <section className="referral"><label><input type="checkbox" checked={selected.referral} onChange={() => { const updated = { ...selected, referral: !selected.referral }; setSelected(updated); setJobs((all) => all.map((item) => item.id === updated.id ? updated : item)) }} /> Referral opportunity</label><p>Referral priority is separate from skills-fit scoring.</p></section>
        </aside>
      </section>
      <section className="pipeline"><div className="section-heading"><div><h2>Your pipeline</h2><p>Track every decision from review through offer.</p></div></div><div className="pipeline-grid">{pipeline.map(({ stage, count }) => <div className="pipeline-stage" key={stage}><span>{stage}</span><strong>{count}</strong></div>)}</div></section>
    </main>
  </div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
