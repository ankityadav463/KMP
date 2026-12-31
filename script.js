const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwQWqRrJTKrF9wTbXPD0fmj_mq0IJLkp2LzRaov187nLS38TentGDqMIK4fih6ymAXjZg/exec";
const $ = id => document.getElementById(id);

const solutions = ["Permanent hiring","Contract staffing","Temporary staffing","Bulk recruitment","Project-based workforce deployment","Industrial manpower supply","Facility management staffing","Executive search and professional recruitment","Payroll support services","Workforce outsourcing solutions"];

const industries = {
"Healthcare and hospitals":"Staff Nurses,GNM Nurses,ICU Nurses,OT Technicians,Lab Technicians,Radiology Technicians,Dialysis Technicians,Pharmacists,Ward Boys,Ward Girls,Nursing Assistants,Hospital Receptionists,Medical Billing Executives,Hospital Administrators",
"Industrial and manufacturing":"Factory Workers,Production Operators,Machine Operators,CNC Operators,Lathe Machine Operators,Welders,Fitters,Fabricators,Electricians,Quality Inspectors,Production Supervisors,Packers,Loaders,Unloaders,Warehouse Staff,Helpers,Store Keepers",
"PEB and construction":"Project Managers,Civil Engineers,Site Engineers,Construction Supervisors,Safety Officers,Surveyors,Steel Fixers,Bar Benders,Shuttering Carpenters,Carpenters,Structural Fabricators,MIG/TIG Welders,Arc Welders,Erection Technicians,Roofing Installers,Cladding Installers,Aluminium Fabricators,Glass Installers,Gypsum Ceiling Workers,Electricians,Plumbers,Painters,Tile Masons,Block Masons,Plaster Masons,Scaffolding Workers,General Construction Labour",
"Security services":"Security Guards,Armed Guards,Security Supervisors,Security Officers,CCTV Operators,Control Room Operators,Bouncers,Fire Safety Personnel,Gate Keepers",
"Housekeeping and facility management":"Housekeeping Staff,Facility Executives,Housekeeping Supervisors,Cleaners,Janitors,Office Boys,Pantry Boys,Maintenance Technicians,Gardeners,Pest Control Technicians,Waste Management Staff",
"Hospitality and service":"Hotel Managers,Front Office Executives,Receptionists,Chefs,Cooks,Commis Chefs,Kitchen Helpers,Waiters,Stewards,Bartenders,Baristas,Housekeeping Attendants,Banquet Staff,Restaurant Managers",
"Corporate and professional":"HR Executives,HR Managers,Talent Acquisition Specialists,Recruiters,Admin Executives,Front Desk Executives,Office Assistants,Document Controllers,Accountants,Accounts Executives,Finance Managers,Auditors,Cashiers,Sales Executives,Business Development Executives,Marketing Executives,Digital Marketing Specialists,Telecallers,Software Developers,Web Developers,IT Support Engineers,Network Engineers,Computer Operators,Data Entry Operators",
"Logistics and warehousing":"Warehouse Executives,Inventory Controllers,Store Keepers,Dispatch Executives,Pickers,Packers,Delivery Associates,Loading-Unloading Staff",
"Transportation and heavy equipment":"Light Vehicle Drivers,Heavy Vehicle Drivers,Truck Drivers,Bus Drivers,Crane Operators,Forklift Operators,Dozer Operators,Payloader Operators,Excavator Operators,Roller Operators,Backhoe Loader Operators,JCB Operators",
"Garments and textile":"Production Managers,Production Supervisors,Cutting Masters,Pattern Masters,Tailors,Sewing Machine Operators,Stitching Operators,Quality Checkers,Ironing Staff,Packing Staff,Helpers",
"BPO and customer support":"Customer Care Executives,Telecallers,Telesales Executives,Customer Support Representatives,Technical Support Executives,Team Leaders,Process Trainers,Quality Analysts"
};

const steps = [["Requirement","Role, location, experience, salary and joining date."],["Sourcing","Database, outreach and references."],["Screening","Profile and suitability check."],["Shortlisting","Relevant profiles are shared."],["Interviews","Scheduling and follow-up."],["Joining","Offer and post-joining support."]];

const why = ["Experienced recruitment team","Fast turnaround time","PAN India workforce support","Skilled, semi-skilled and unskilled staffing","Industry-specific recruitment","Client-centric approach","Workforce compliance support","Quality screening and verification","Cost-effective hiring","Reliable replacement support"];

const card = (title, text = "") => `<div class="card"><h3>${title}</h3><p>${text}</p></div>`;
$("sol").innerHTML = solutions.map(s => card(s)).join("");
$("steps").innerHTML = steps.map((s, i) => card(`${i + 1}. ${s[0]}`, s[1])).join("");
$("why").innerHTML = why.map(w => card("✓ " + w)).join("");

// Industries, job search and one-click apply
function showRoles(list) {
  $("roles").innerHTML = "";
  list.forEach(([role, industry]) => {
    const b = document.createElement("button");
    b.textContent = role;
    b.title = "Apply as " + role;
    b.onclick = () => {
      $("job").value = role;
      $("industry").value = industry;
      $("apply").scrollIntoView();
    };
    $("roles").append(b);
  });
  if (!list.length) $("roles").textContent = "No matching job. You can still apply below.";
}
const rolesOf = name => industries[name].split(",").map(r => [r, name]);

Object.keys(industries).forEach(name => {
  const tab = document.createElement("button");
  tab.textContent = name;
  tab.onclick = () => {
    document.querySelectorAll("#tabs button").forEach(t => t.classList.toggle("on", t === tab));
    $("search").value = "";
    showRoles(rolesOf(name));
  };
  $("tabs").append(tab);
  $("industry").add(new Option(name));
});
$("tabs").firstChild.click();

$("search").oninput = e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) return $("tabs").firstChild.click();
  showRoles(Object.keys(industries).flatMap(rolesOf).filter(r => r[0].toLowerCase().includes(q)));
};

// Mobile menu
$("menu").onclick = () => $("links").classList.toggle("open");
$("links").onclick = () => $("links").classList.remove("open");

// Counting numbers
document.querySelectorAll("[data-n]").forEach(el => {
  let n = 0;
  const timer = setInterval(() => {
    el.textContent = ++n;
    if (n >= +el.dataset.n) clearInterval(timer);
  }, 100);
});

// Scroll animation
const watcher = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) i.target.classList.remove("hide");
}));
document.querySelectorAll("section").forEach(s => { s.classList.add("hide"); watcher.observe(s); });

// Application form
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, msg = $("msg"), file = $("pdf").files[0];
  const data = new URLSearchParams(new FormData(form));
  if (!file && !data.get("resume")) return msg.textContent = "Add a PDF resume or a resume link.";
  if (file && (!/\.pdf$/i.test(file.name) || file.size > 5 * 1024 * 1024)) return msg.textContent = "Choose a PDF of 5 MB or less.";
  if (!SCRIPT_URL.startsWith("https://")) return msg.textContent = "The form is not connected yet.";
  const button = form.querySelector("button");
  button.disabled = true;
  msg.textContent = "Sending...";
  try {
    if (file) {
      data.set("pdf", await new Promise((ok, fail) => {
        const reader = new FileReader();
        reader.onload = () => ok(reader.result.split(",")[1]);
        reader.onerror = fail;
        reader.readAsDataURL(file);
      }));
    }
    await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: data });
    form.reset();
    msg.textContent = "Your application has been submitted.";
  } catch {
    msg.textContent = "Could not send. Please try again.";
  }
  button.disabled = false;
});