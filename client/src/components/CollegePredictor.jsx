import { useState } from "react";

// ── 50+ Colleges Database ──────────────────────────────────────
const COLLEGES = [
  // Pune
  { id:1,  name:"COEP Technological University",     city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:98, type:"Government",  fees:85000  },
  { id:2,  name:"COEP Technological University",     city:"Pune",      district:"Pune",       branch:"Electronics Engineering", cutoff:95, type:"Government",  fees:85000  },
  { id:3,  name:"PICT Pune",                         city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:91, type:"Private",     fees:170000 },
  { id:4,  name:"PICT Pune",                         city:"Pune",      district:"Pune",       branch:"IT Engineering",          cutoff:88, type:"Private",     fees:170000 },
  { id:5,  name:"MIT-WPU Pune",                      city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:84, type:"Private",     fees:210000 },
  { id:6,  name:"MIT-WPU Pune",                      city:"Pune",      district:"Pune",       branch:"Mechanical Engineering",  cutoff:72, type:"Private",     fees:195000 },
  { id:7,  name:"Symbiosis Institute of Technology", city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:82, type:"Private",     fees:250000 },
  { id:8,  name:"Symbiosis Institute of Technology", city:"Pune",      district:"Pune",       branch:"Electronics Engineering", cutoff:75, type:"Private",     fees:240000 },
  { id:9,  name:"PVPIT Pune",                        city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:63, type:"Private",     fees:120000 },
  { id:10, name:"PVPIT Pune",                        city:"Pune",      district:"Pune",       branch:"Civil Engineering",       cutoff:52, type:"Private",     fees:110000 },
  { id:11, name:"Cummins College of Engineering",    city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:79, type:"Private",     fees:145000 },
  { id:12, name:"JSPM RSCOE Pune",                  city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:68, type:"Private",     fees:115000 },
  { id:13, name:"AISSMS College of Engg Pune",      city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:74, type:"Private",     fees:128000 },
  { id:14, name:"Indira College of Engineering",    city:"Pune",      district:"Pune",       branch:"IT Engineering",          cutoff:66, type:"Private",     fees:118000 },
  { id:15, name:"DCOER Pune",                       city:"Pune",      district:"Pune",       branch:"Computer Engineering",    cutoff:61, type:"Private",     fees:108000 },
  // Mumbai
  { id:16, name:"VJTI Mumbai",                      city:"Mumbai",    district:"Mumbai",     branch:"Computer Engineering",    cutoff:97, type:"Government",  fees:95000  },
  { id:17, name:"VJTI Mumbai",                      city:"Mumbai",    district:"Mumbai",     branch:"Mechanical Engineering",  cutoff:90, type:"Government",  fees:90000  },
  { id:18, name:"VJTI Mumbai",                      city:"Mumbai",    district:"Mumbai",     branch:"Electronics Engineering", cutoff:92, type:"Government",  fees:90000  },
  { id:19, name:"ICT Mumbai",                       city:"Mumbai",    district:"Mumbai",     branch:"Chemical Engineering",    cutoff:94, type:"Government",  fees:80000  },
  { id:20, name:"SPIT Mumbai",                      city:"Mumbai",    district:"Mumbai",     branch:"Computer Engineering",    cutoff:88, type:"Govt Aided",  fees:105000 },
  { id:21, name:"SPIT Mumbai",                      city:"Mumbai",    district:"Mumbai",     branch:"Electronics Engineering", cutoff:84, type:"Govt Aided",  fees:105000 },
  { id:22, name:"KJ Somaiya Mumbai",               city:"Mumbai",    district:"Mumbai",     branch:"Computer Engineering",    cutoff:80, type:"Private",     fees:175000 },
  { id:23, name:"KJ Somaiya Mumbai",               city:"Mumbai",    district:"Mumbai",     branch:"Mechanical Engineering",  cutoff:70, type:"Private",     fees:165000 },
  { id:24, name:"Thadomal Shahani Mumbai",          city:"Mumbai",    district:"Mumbai",     branch:"Computer Engineering",    cutoff:82, type:"Private",     fees:160000 },
  { id:25, name:"Fr. CRCE Mumbai",                 city:"Mumbai",    district:"Mumbai",     branch:"Computer Engineering",    cutoff:78, type:"Private",     fees:155000 },
  { id:26, name:"TSEC Mumbai",                      city:"Mumbai",    district:"Mumbai",     branch:"IT Engineering",          cutoff:76, type:"Private",     fees:150000 },
  // Nagpur
  { id:27, name:"RCOEM Nagpur",                     city:"Nagpur",    district:"Nagpur",     branch:"Computer Engineering",    cutoff:75, type:"Private",     fees:130000 },
  { id:28, name:"RCOEM Nagpur",                     city:"Nagpur",    district:"Nagpur",     branch:"Electronics Engineering", cutoff:68, type:"Private",     fees:125000 },
  { id:29, name:"YCCE Nagpur",                      city:"Nagpur",    district:"Nagpur",     branch:"Mechanical Engineering",  cutoff:62, type:"Private",     fees:110000 },
  { id:30, name:"YCCE Nagpur",                      city:"Nagpur",    district:"Nagpur",     branch:"Computer Engineering",    cutoff:70, type:"Private",     fees:112000 },
  { id:31, name:"PCE Nagpur",                       city:"Nagpur",    district:"Nagpur",     branch:"IT Engineering",          cutoff:60, type:"Private",     fees:100000 },
  // Amravati
  { id:32, name:"GCOE Amravati",                    city:"Amravati",  district:"Amravati",   branch:"Computer Engineering",    cutoff:67, type:"Government",  fees:75000  },
  { id:33, name:"GCOE Amravati",                    city:"Amravati",  district:"Amravati",   branch:"Civil Engineering",       cutoff:55, type:"Government",  fees:70000  },
  { id:34, name:"PRMCEAM Badnera",                  city:"Amravati",  district:"Amravati",   branch:"Mechanical Engineering",  cutoff:48, type:"Private",     fees:88000  },
  { id:35, name:"SGI Shegaon",                      city:"Shegaon",   district:"Amravati",   branch:"Civil Engineering",       cutoff:42, type:"Private",     fees:80000  },
  // Nashik
  { id:36, name:"KK Wagh College Nashik",           city:"Nashik",    district:"Nashik",     branch:"Computer Engineering",    cutoff:72, type:"Private",     fees:125000 },
  { id:37, name:"KK Wagh College Nashik",           city:"Nashik",    district:"Nashik",     branch:"Mechanical Engineering",  cutoff:60, type:"Private",     fees:115000 },
  { id:38, name:"NBN Sinhgad College Nashik",       city:"Nashik",    district:"Nashik",     branch:"Computer Engineering",    cutoff:65, type:"Private",     fees:118000 },
  { id:39, name:"SSVPS College Dhule",              city:"Dhule",     district:"Nashik",     branch:"Civil Engineering",       cutoff:48, type:"Private",     fees:90000  },
  { id:40, name:"PDVVPF Pravaranagar",              city:"Ahmednagar",district:"Nashik",     branch:"Computer Engineering",    cutoff:58, type:"Private",     fees:95000  },
  // Aurangabad
  { id:41, name:"MGM College of Engineering",       city:"Aurangabad",district:"Aurangabad", branch:"Computer Engineering",    cutoff:68, type:"Private",     fees:120000 },
  { id:42, name:"MGM College of Engineering",       city:"Aurangabad",district:"Aurangabad", branch:"Mechanical Engineering",  cutoff:58, type:"Private",     fees:112000 },
  { id:43, name:"Deogiri Institute of Engineering", city:"Aurangabad",district:"Aurangabad", branch:"IT Engineering",          cutoff:60, type:"Private",     fees:105000 },
  // Kolhapur / Sangli
  { id:44, name:"Walchand College Sangli",          city:"Sangli",    district:"Kolhapur",   branch:"Computer Engineering",    cutoff:83, type:"Government",  fees:78000  },
  { id:45, name:"Walchand College Sangli",          city:"Sangli",    district:"Kolhapur",   branch:"Electronics Engineering", cutoff:76, type:"Government",  fees:76000  },
  { id:46, name:"DY Patil College Kolhapur",        city:"Kolhapur",  district:"Kolhapur",   branch:"Computer Engineering",    cutoff:64, type:"Private",     fees:115000 },
  { id:47, name:"KIT Kolhapur",                     city:"Kolhapur",  district:"Kolhapur",   branch:"Mechanical Engineering",  cutoff:55, type:"Private",     fees:100000 },
  // Nanded / Latur / Solapur
  { id:48, name:"SGGS Nanded",                      city:"Nanded",    district:"Nanded",     branch:"Computer Engineering",    cutoff:74, type:"Government",  fees:72000  },
  { id:49, name:"SGGS Nanded",                      city:"Nanded",    district:"Nanded",     branch:"Electronics Engineering", cutoff:66, type:"Government",  fees:70000  },
  { id:50, name:"SGGS Nanded",                      city:"Nanded",    district:"Nanded",     branch:"Civil Engineering",       cutoff:52, type:"Government",  fees:68000  },
  { id:51, name:"Walchand Institute Solapur",       city:"Solapur",   district:"Solapur",    branch:"Computer Engineering",    cutoff:70, type:"Private",     fees:112000 },
  { id:52, name:"SVERI College Pandharpur",         city:"Solapur",   district:"Solapur",    branch:"Mechanical Engineering",  cutoff:45, type:"Private",     fees:85000  },
];

const BRANCHES  = ["All Branches","Computer Engineering","IT Engineering","Electronics Engineering","Mechanical Engineering","Civil Engineering","Chemical Engineering"];
const CATEGORIES= ["General (OPEN)","OBC","SC","ST","NT-B","NT-C","NT-D","VJ/DT","EWS","PWD"];
const STREAMS   = ["PCM (Engineering)","PCB (Medical)","PCMB (Both)"];
const DISTRICTS = ["All Maharashtra","Pune","Mumbai","Nagpur","Nashik","Aurangabad","Kolhapur","Amravati","Solapur","Nanded"];
const CAT_BONUS = {"General (OPEN)":0,OBC:3,SC:10,ST:12,"NT-B":7,"NT-C":7,"NT-D":7,"VJ/DT":10,EWS:4,PWD:8};

const cardStyle = { background:"#fff", border:"1.5px solid #e9d5ff", borderRadius:18, boxShadow:"0 4px 20px rgba(124,58,237,0.08)" };
const purpleGrad = "linear-gradient(135deg,#7c3aed,#a78bfa)";

function DropDown({ label, emoji, value, onChange, options }) {
  return (
    <div>
      <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#5b4d6e", marginBottom:6 }}>{emoji} {label}</label>
      <div style={{ position:"relative" }}>
        <select value={value} onChange={e=>onChange(e.target.value)}
          style={{ width:"100%", padding:"11px 34px 11px 13px", borderRadius:11, border:"1.5px solid #d8d0e8",
            background:"#faf8ff", color:"#2d1f45", fontSize:14, outline:"none", boxSizing:"border-box",
            appearance:"none", WebkitAppearance:"none", cursor:"pointer", fontFamily:"inherit" }}>
          {options.map(o=><option key={o}>{o}</option>)}
        </select>
        <span style={{ position:"absolute", right:11, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", color:"#a78bfa", fontSize:11 }}>▾</span>
      </div>
    </div>
  );
}

function Meter({ val }) {
  const col = val>=90?"#7c3aed":val>=75?"#a78bfa":val>=60?"#c4b5fd":"#e9d5ff";
  return (
    <div style={{ height:7, background:"#e9d5ff", borderRadius:99, overflow:"hidden", marginTop:8 }}>
      <div style={{ height:"100%", width:`${Math.min(100,val)}%`, background:col, borderRadius:99, transition:"width .9s cubic-bezier(.4,0,.2,1)" }} />
    </div>
  );
}

function CollegeCard({ c, rank, score }) {
  const diff   = score - c.cutoff;
  const chance = diff>=5?"High":diff>=0?"Medium":diff>=-5?"Low":"Very Low";
  const cmap   = { High:"#16a34a", Medium:"#d97706", Low:"#dc2626", "Very Low":"#9ca3af" };
  const bgmap  = { High:"#f0fdf4", Medium:"#fffbeb", Low:"#fef2f2", "Very Low":"#f9fafb" };
  const tmap   = { Government:"#16a34a", "Govt Aided":"#2563eb", Private:"#7c3aed" };
  const fees   = "₹"+(c.fees/1000).toFixed(0)+"K/yr";
  return (
    <div className="ccard" style={{ ...cardStyle, padding:"15px 18px", display:"flex", gap:13, alignItems:"center",
        transition:"transform .2s,box-shadow .2s", animation:`fadeUp 0.35s ${rank*.06}s both` }}>
      <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#ede9fe,#ddd6fe)",
          display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:"#7c3aed", fontSize:14, flexShrink:0 }}>{rank}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontWeight:600, color:"#2d1f45", fontSize:13.5, marginBottom:3 }}>{c.name}</div>
        <div style={{ fontSize:12, color:"#7c6fa0", display:"flex", gap:6, flexWrap:"wrap", alignItems:"center" }}>
          <span>{c.branch}</span>
          <span style={{ background:`${tmap[c.type]||"#7c3aed"}18`, color:tmap[c.type]||"#7c3aed",
              border:`1px solid ${tmap[c.type]||"#7c3aed"}44`, borderRadius:99, padding:"1px 8px", fontSize:10, fontWeight:700 }}>{c.type}</span>
          <span style={{ color:"#a78bfa" }}>📍 {c.city}</span>
        </div>
      </div>
      <div style={{ textAlign:"right", flexShrink:0 }}>
        <div style={{ background:bgmap[chance], color:cmap[chance], borderRadius:20, padding:"3px 11px", fontSize:11, fontWeight:700, marginBottom:4 }}>{chance}</div>
        <div style={{ fontSize:11, color:"#a78bfa" }}>Cutoff {c.cutoff}%ile</div>
        <div style={{ fontSize:11, color:"#9ca3af" }}>{fees}</div>
      </div>
    </div>
  );
}

async function getAIAdvice(form, results) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens:200,
      messages:[{
        role:"user",
        content:`You are an expert MHT-CET counselor for Maharashtra engineering admissions 2024.
Student: CET Percentile ${form.cetScore}, 12th% ${form.twelfthPct||"N/A"}, Category ${form.category}, Stream ${form.stream}, District pref ${form.district}, Adjusted percentile ${results.adjusted.toFixed(2)}.
Top match: ${results.matched[0]?.name||"None"} (${results.matched[0]?.branch}). Total ${results.matched.length} colleges found.
Give short, friendly counseling advice in 3-4 sentences: mention realistic college tier, one CAP round strategy tip, encouraging close. Max 75 words.`
      }]
    })
  });
  const data = await res.json();
  return data.content?.[0]?.text || "Great score! Fill your top preferences wisely in each CAP round and don't leave any option blank. You have a strong chance at reputed colleges — stay confident! 🎓";
}

function printPDF(form, results) {
  const rows = results.matched.map((c,i)=>{
    const d=results.adjusted-c.cutoff;
    const ch=d>=5?"✅ High":d>=0?"🟡 Medium":d>=-5?"🔴 Low":"⬜ Very Low";
    return `<tr><td>${i+1}</td><td>${c.name}</td><td>${c.branch}</td><td>${c.city}</td><td>${c.type}</td><td>${c.cutoff}</td><td>${ch}</td><td>₹${(c.fees/1000).toFixed(0)}K</td></tr>`;
  }).join("");
  const w=window.open("","_blank");
  w.document.write(`<!DOCTYPE html><html><head><title>MHT-CET Report</title>
  <style>
    body{font-family:Georgia,serif;background:#faf8ff;color:#2d1f45;padding:30px;max-width:960px;margin:0 auto}
    h1{color:#7c3aed;margin:0 0 4px;font-size:26px}
    .sub{color:#7c6fa0;font-size:13px;margin-bottom:18px}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:16px 0}
    .box{background:#fff;border:1.5px solid #e9d5ff;border-radius:12px;padding:14px;text-align:center}
    .bv{font-size:28px;font-weight:800;color:#7c3aed} .bl{font-size:12px;color:#7c6fa0;margin-top:3px}
    table{width:100%;border-collapse:collapse;margin-top:16px;font-size:13px}
    th{background:#7c3aed;color:#fff;padding:9px 10px;text-align:left}
    td{padding:8px 10px;border-bottom:1px solid #e9d5ff}
    tr:nth-child(even){background:#faf8ff}
    .foot{text-align:center;color:#9ca3af;font-size:11px;margin-top:20px}
    @media print{body{padding:12px}}
  </style></head><body>
  <h1>🎓 MHT-CET 2024 — College Prediction Report</h1>
  <div class="sub">Generated on ${new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"})} &nbsp;|&nbsp; mht-cet.mahacet.org</div>
  <div class="grid">
    <div class="box"><div class="bv">${form.cetScore}</div><div class="bl">CET Percentile</div></div>
    <div class="box"><div class="bv">${results.adjusted.toFixed(2)}</div><div class="bl">Adjusted (${form.category})</div></div>
    <div class="box"><div class="bv">${results.matched.length}</div><div class="bl">Colleges Found</div></div>
  </div>
  <p style="font-size:13px"><strong>Stream:</strong> ${form.stream} &nbsp;|&nbsp; <strong>District:</strong> ${form.district} &nbsp;|&nbsp; <strong>Branch:</strong> ${form.branch}</p>
  <table><thead><tr><th>#</th><th>College</th><th>Branch</th><th>City</th><th>Type</th><th>Cutoff</th><th>Chance</th><th>Fees/yr</th></tr></thead>
  <tbody>${rows}</tbody></table>
  <div class="foot">⚠️ Indicative predictions based on 2023-24 data. Official CAP cutoffs may vary.</div>
  </body></html>`);
  w.document.close();
  setTimeout(()=>w.print(),400);
}

export default function CollegePredictor() {
  const [form,     setForm]    = useState({ cetScore:"", twelfthPct:"", category:"General (OPEN)", stream:"PCM (Engineering)", district:"All Maharashtra", branch:"All Branches", homeDistrict:false });
  const [results,  setResults] = useState(null);
  const [loading,  setLoading] = useState(false);
  const [aiAdvice, setAdvice]  = useState("");
  const [aiLoad,   setAILoad]  = useState(false);
  const [tab,      setTab]     = useState("all");
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const predict = () => {
    if(!form.cetScore) return;
    setLoading(true); setAdvice(""); setResults(null);
    const score    = parseFloat(form.cetScore);
    const adjusted = score + (CAT_BONUS[form.category]||0);
    let pool = COLLEGES.filter(c=>{
      const dOk = form.district==="All Maharashtra"||c.district===form.district;
      const bOk = form.branch==="All Branches"||c.branch===form.branch;
      return dOk && bOk && adjusted >= c.cutoff-10;
    }).sort((a,b)=>b.cutoff-a.cutoff);
    if(form.homeDistrict) pool=pool.map(c=>({...c,cutoff:Math.max(0,c.cutoff-3)}));
    const res={matched:pool,adjusted,score};
    setTimeout(async ()=>{
      setResults(res); setLoading(false); setTab("all");
      setAILoad(true);
      try{ setAdvice(await getAIAdvice(form,res)); }
      catch{ setAdvice("Based on your score, fill your CAP preferences carefully — prioritise by branch first, then college. You've got great options ahead! 🎓"); }
      setAILoad(false);
    },1200);
  };

  const reset=()=>{ setResults(null); setAdvice(""); setForm(f=>({...f,cetScore:"",twelfthPct:""})); };

  const filtered = results
    ? tab==="high" ? results.matched.filter(c=>results.adjusted>=c.cutoff+5)
    : tab==="govt" ? results.matched.filter(c=>c.type==="Government"||c.type==="Govt Aided")
    : results.matched
    : [];

  const inp = { width:"100%", padding:"12px 14px", borderRadius:11, border:"1.5px solid #d8d0e8",
    background:"#faf8ff", color:"#2d1f45", fontSize:15, boxSizing:"border-box", fontFamily:"inherit",
    outline:"none", transition:"border-color .2s,box-shadow .2s" };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(150deg,#f3f0fa 0%,#ede9fe 45%,#fdf4ff 100%)", fontFamily:"Georgia,serif", padding:"28px 14px" }}>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes shimmer{0%,100%{opacity:.5}50%{opacity:1}}
        .ccard:hover{transform:translateY(-3px)!important;box-shadow:0 10px 32px rgba(124,58,237,0.18)!important}
        select:focus,input:focus{border-color:#7c3aed!important;box-shadow:0 0 0 3px rgba(124,58,237,0.13)!important;outline:none}
        input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}
        input::placeholder{color:#c4b5fd}
        .tb{padding:8px 16px;border-radius:99px;border:1.5px solid #d8d0e8;background:#fff;color:#5b4d6e;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;font-family:inherit}
        .tb.on{background:linear-gradient(135deg,#7c3aed,#a78bfa);color:#fff;border-color:transparent}
      `}</style>

      {/* Header */}
      <div style={{ textAlign:"center", marginBottom:26, animation:"fadeUp .6s both" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(124,58,237,0.1)",
            border:"1px solid rgba(124,58,237,0.3)", borderRadius:99, padding:"5px 16px", marginBottom:12 }}>
          <span>🎓</span>
          <span style={{ fontSize:12, fontWeight:700, color:"#7c3aed", letterSpacing:1, textTransform:"uppercase" }}>Maharashtra MHT-CET 2024</span>
        </div>
        <h1 style={{ fontSize:"clamp(24px,5vw,44px)", fontWeight:800, color:"#2d1f45", margin:"0 0 8px", letterSpacing:"-1.5px", lineHeight:1.1 }}>
          AI College Predictor
        </h1>
        <p style={{ color:"#7c6fa0", fontSize:14, maxWidth:460, margin:"0 auto" }}>
          52 colleges · Branch filter · AI counseling · PDF download
        </p>
      </div>

      <div style={{ maxWidth:620, margin:"0 auto" }}>

        {/* Form */}
        <div style={{ ...cardStyle, padding:"26px 24px", marginBottom:14, animation:"fadeUp .6s .1s both" }}>

          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#5b4d6e", marginBottom:6 }}>📊 MHT-CET Percentile *</label>
            <input type="number" min="0" max="100" step="0.01" placeholder="e.g. 87.45"
              value={form.cetScore} onChange={e=>set("cetScore",e.target.value)} style={inp} />
            {form.cetScore && <Meter val={parseFloat(form.cetScore)} />}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:18 }}>
            <div>
              <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#5b4d6e", marginBottom:6 }}>📝 12th Percentage</label>
              <input type="number" min="0" max="100" placeholder="e.g. 78.6"
                value={form.twelfthPct} onChange={e=>set("twelfthPct",e.target.value)}
                style={{ ...inp, padding:"11px 13px", fontSize:14 }} />
            </div>
            <DropDown label="Preferred Branch" emoji="⚙️" value={form.branch} onChange={v=>set("branch",v)} options={BRANCHES} />
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:18 }}>
            <DropDown label="Category *"  emoji="🏷️" value={form.category} onChange={v=>set("category",v)} options={CATEGORIES} />
            <DropDown label="Stream *"    emoji="🔬" value={form.stream}   onChange={v=>set("stream",v)}   options={STREAMS}   />
          </div>

          <div style={{ marginBottom:16 }}>
            <DropDown label="Preferred District" emoji="📍" value={form.district} onChange={v=>set("district",v)} options={DISTRICTS} />
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:10, background:"#faf8ff", borderRadius:11,
              padding:"10px 13px", border:"1.5px solid #e9d5ff", marginBottom:20 }}>
            <input type="checkbox" id="hd" checked={form.homeDistrict} onChange={e=>set("homeDistrict",e.target.checked)}
              style={{ width:17, height:17, accentColor:"#7c3aed", cursor:"pointer" }} />
            <label htmlFor="hd" style={{ color:"#5b4d6e", fontSize:14, cursor:"pointer" }}>Apply Home District quota (−3 percentile benefit)</label>
          </div>

          <button onClick={predict} disabled={!form.cetScore||loading}
            style={{ width:"100%", padding:"14px", borderRadius:13, border:"none",
              background:!form.cetScore||loading?"#e9d5ff":purpleGrad,
              color:!form.cetScore||loading?"#c4b5fd":"#fff",
              fontSize:15, fontWeight:700, cursor:!form.cetScore||loading?"not-allowed":"pointer",
              fontFamily:"inherit", transition:"opacity .2s" }}>
            {loading
              ? <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                  <span style={{ width:16, height:16, border:"2px solid rgba(255,255,255,.4)", borderTopColor:"#fff",
                    borderRadius:"50%", animation:"spin .8s linear infinite", display:"inline-block" }} />
                  Predicting Colleges...
                </span>
              : "🔍  Predict My Colleges"}
          </button>
        </div>

        {/* Results */}
        {results && (
          <div style={{ animation:"fadeUp .5s both" }}>

            {/* Score banner */}
            <div style={{ background:purpleGrad, borderRadius:18, padding:"20px 22px", marginBottom:12, color:"#fff", textAlign:"center" }}>
              <div style={{ fontSize:13, opacity:.8, marginBottom:4 }}>Adjusted Percentile · {form.category}</div>
              <div style={{ fontSize:48, fontWeight:900, letterSpacing:-2, lineHeight:1 }}>{results.adjusted.toFixed(2)}</div>
              <div style={{ fontSize:12, opacity:.7, marginTop:5 }}>Base {results.score} + {CAT_BONUS[form.category]} category benefit</div>
            </div>

            {/* AI Advice */}
            <div style={{ ...cardStyle, padding:"16px 18px", marginBottom:12, borderLeft:"4px solid #7c3aed" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                <span style={{ fontSize:18 }}>🤖</span>
                <span style={{ fontWeight:700, color:"#7c3aed", fontSize:14 }}>AI Counselor Advice</span>
                {aiLoad && <span style={{ fontSize:11, color:"#a78bfa", animation:"shimmer 1.2s infinite" }}>Generating...</span>}
              </div>
              {aiAdvice
                ? <p style={{ color:"#3b2060", fontSize:14, lineHeight:1.65, margin:0 }}>{aiAdvice}</p>
                : <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                    {[90,70,50].map(w=><div key={w} style={{ height:13, width:`${w}%`, background:"#e9d5ff", borderRadius:6, animation:"shimmer 1.2s infinite" }} />)}
                  </div>}
            </div>

            {/* Stats */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:12 }}>
              {[
                { v:results.matched.filter(c=>results.adjusted>=c.cutoff+5).length,  l:"High Chance",   c:"#16a34a" },
                { v:results.matched.filter(c=>results.adjusted>=c.cutoff&&results.adjusted<c.cutoff+5).length, l:"Medium Chance", c:"#d97706" },
                { v:results.matched.filter(c=>c.type==="Government"||c.type==="Govt Aided").length, l:"Govt Colleges", c:"#2563eb" },
              ].map(s=>(
                <div key={s.l} style={{ ...cardStyle, padding:"13px", textAlign:"center" }}>
                  <div style={{ fontSize:28, fontWeight:800, color:s.c }}>{s.v}</div>
                  <div style={{ fontSize:11, color:"#5b4d6e", marginTop:2 }}>{s.l}</div>
                </div>
              ))}
            </div>

            {/* Tabs + PDF button */}
            <div style={{ display:"flex", gap:8, marginBottom:10, flexWrap:"wrap", alignItems:"center" }}>
              {[["all","All"],["high","High ✅"],["govt","Govt 🏛️"]].map(([k,l])=>(

                <button key={k} className={`tb${tab===k?" on":""}`} onClick={()=>setTab(k)}>{l}</button>
              ))}
              <button onClick={()=>printPDF(form,results)}
                style={{ marginLeft:"auto", padding:"8px 14px", borderRadius:99, border:"1.5px solid #7c3aed",
                  background:"#fff", color:"#7c3aed", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
                📄 Download PDF
              </button>
            </div>

            {/* College cards */}
            <div style={{ display:"flex", flexDirection:"column", gap:9, marginBottom:12 }}>
              {filtered.length===0
                ? <div style={{ ...cardStyle, padding:"28px", textAlign:"center", color:"#a78bfa" }}>No colleges match this filter.</div>
                : filtered.map((c,i)=><CollegeCard key={c.id+i} c={c} rank={i+1} score={results.adjusted} />)}
            </div>

            {/* Bottom buttons */}
            <div style={{ display:"flex", gap:10, marginBottom:6 }}>
              <button onClick={reset}
                style={{ flex:1, padding:"12px", borderRadius:12, border:"1.5px solid #d8d0e8",
                  background:"#fff", color:"#5b4d6e", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
                ← Try Again
              </button>
              <button onClick={()=>printPDF(form,results)}
                style={{ flex:1, padding:"12px", borderRadius:12, border:"none", background:purpleGrad,
                  color:"#fff", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
                📄 Save PDF Report
              </button>
            </div>
          </div>
        )}

        <p style={{ textAlign:"center", color:"#c4b5fd", fontSize:11, marginTop:18 }}>
          ⚠️ Predictions based on 2023-24 cutoff data. CAP round results may differ. &nbsp;|&nbsp; mht-cet.mahacet.org
        </p>
      </div>
    </div>
  );
}