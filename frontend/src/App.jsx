import { useState, useEffect, useCallback } from "react";
import {
  employeeService,
  attendanceService,
  accessService,
  departmentService,
  shiftService,
  dashboardService,
  esslService,
} from "./services/api";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --pr:#2563eb;--prl:#eff6ff;--prd:#1d4ed8;--prm:#0ea5e9;
  --bg:#f3f7fb;--sf:#fff;--sf2:#eef3f8;--sf3:#d8e2ee;
  --bd:#e5e7eb;--bd2:#d1d5db;--tx:#111827;--tx2:#6b7280;--tx3:#9ca3af;
  --ok:#059669;--okb:#ecfdf5;--er:#dc2626;--erb:#fef2f2;
  --wn:#d97706;--wnb:#fffbeb;--inf:#2563eb;--infb:#eff6ff;
  --sw:260px;--th:64px;--r:12px;--rs:8px;--rx:6px;
  --sh:0 1px 3px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.04);
  --shm:0 4px 12px rgba(0,0,0,.08);
  --fn:'Plus Jakarta Sans',sans-serif;--mo:'JetBrains Mono',monospace;
}
body{font-family:var(--fn);background:var(--bg);color:var(--tx);font-size:14px;line-height:1.5}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-thumb{background:var(--sf3);border-radius:10px}
.app{display:flex;height:100vh;overflow:hidden}
/* SIDEBAR */
.sb{width:var(--sw);flex-shrink:0;background:var(--sf);border-right:1px solid var(--bd);display:flex;flex-direction:column;height:100vh;overflow:hidden;transition:width .25s;z-index:50}
.sb.col{width:68px}
.sbh{height:var(--th);display:flex;align-items:center;padding:0 18px;border-bottom:1px solid var(--bd);flex-shrink:0;gap:10px}
.logo{width:34px;height:34px;border-radius:10px;flex-shrink:0;background:var(--pr);display:flex;align-items:center;justify-content:center}
.logo svg{width:18px;height:18px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lt{font-size:15px;font-weight:800;color:var(--tx);white-space:nowrap;overflow:hidden}
.ls{font-size:10px;color:var(--tx2);white-space:nowrap}
.nb{flex:1;overflow-y:auto;padding:12px 10px}
.nsl{font-size:10px;font-weight:700;color:var(--tx3);letter-spacing:.1em;text-transform:uppercase;padding:10px 8px 5px;white-space:nowrap;overflow:hidden}
.sb.col .nsl{opacity:0;height:0;padding:0;margin:0}
.ni{display:flex;align-items:center;gap:10px;padding:10px;border-radius:var(--rs);cursor:pointer;color:var(--tx2);font-weight:500;font-size:13.5px;transition:all .15s;margin-bottom:1px;position:relative;user-select:none;white-space:nowrap}
.ni:hover{background:var(--sf2);color:var(--tx)}
.ni.act{background:var(--prl);color:var(--pr)}
.nic{width:20px;height:20px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:17px}
.nil{flex:1;overflow:hidden;text-overflow:ellipsis}
.nbg{background:var(--er);color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:20px;font-family:var(--mo);flex-shrink:0}
.sb.col .nil,.sb.col .nbg{display:none}
.sb.col .ni{justify-content:center}
.sbf{padding:12px 10px;border-top:1px solid var(--bd);flex-shrink:0}
.ur{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:var(--rs);cursor:pointer;transition:background .15s}
.ur:hover{background:var(--sf2)}
.ua{width:34px;height:34px;border-radius:10px;flex-shrink:0;background:linear-gradient(135deg,var(--pr),var(--prm));display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700}
.un{font-size:13px;font-weight:600;color:var(--tx)}
.uro{font-size:11px;color:var(--tx2)}
.sb.col .un,.sb.col .uro{display:none}
.sb.col .ur{justify-content:center;padding:8px}
/* MAIN */
.ma{flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0}
.tb{height:var(--th);background:var(--sf);border-bottom:1px solid var(--bd);display:flex;align-items:center;padding:0 24px;gap:12px;flex-shrink:0}
.tbt{width:34px;height:34px;border-radius:var(--rs);border:1px solid var(--bd);background:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--tx2);transition:background .15s;flex-shrink:0}
.tbt:hover{background:var(--sf2)}
.bc{flex:1;display:flex;align-items:center;gap:6px;font-size:13px;color:var(--tx2)}
.bc span{color:var(--tx);font-weight:600}
.tbr{display:flex;align-items:center;gap:8px}
.tbb{width:36px;height:36px;border-radius:var(--rs);border:1px solid var(--bd);background:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--tx2);font-size:16px;position:relative;transition:background .15s}
.tbb:hover{background:var(--sf2)}
.nd{width:7px;height:7px;background:var(--er);border-radius:50%;position:absolute;top:6px;right:6px;border:1.5px solid #fff}
.clk{font-family:var(--mo);font-size:12px;color:var(--pr);font-weight:500;background:var(--prl);padding:5px 10px;border-radius:var(--rs)}
.tbu{display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 8px;border-radius:var(--rs);transition:background .15s}
.tbu:hover{background:var(--sf2)}
.tba{width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,var(--pr),var(--prm));display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700}
.tbn{font-size:13px;font-weight:600}
/* PAGE */
.pc{flex:1;overflow-y:auto;padding:24px}
.ph{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;gap:12px}
.ptt{font-size:20px;font-weight:800;color:var(--tx)}
.pts{font-size:13px;color:var(--tx2);margin-top:2px}
/* BTN */
.btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:var(--rs);border:none;cursor:pointer;font-size:13px;font-weight:600;font-family:var(--fn);transition:all .15s;flex-shrink:0}
.bp{background:var(--pr);color:#fff}.bp:hover{background:var(--prd)}
.bo{background:#fff;color:var(--tx);border:1px solid var(--bd2)}.bo:hover{background:var(--sf2)}
.bd2{background:var(--erb);color:var(--er);border:1px solid #fca5a5}.bd2:hover{background:#fee2e2}
.bs{background:var(--okb);color:var(--ok);border:1px solid #6ee7b7}
.bsm{padding:5px 10px;font-size:12px}
.bi{padding:7px}
.btn:disabled{opacity:.5;cursor:not-allowed}
.bg{display:flex;gap:6px;flex-wrap:wrap}
/* CARD */
.card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);box-shadow:var(--sh)}
.ch{padding:16px 20px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between;gap:12px}
.ct{font-size:14px;font-weight:700;color:var(--tx)}
.cs{font-size:12px;color:var(--tx2);margin-top:2px}
.cb{padding:20px}
/* STAT */
.sr{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
.sc{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:20px;box-shadow:var(--sh);transition:box-shadow .15s,transform .15s;cursor:default}
.sc:hover{box-shadow:var(--shm);transform:translateY(-1px)}
.si{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:12px}
.si.pu{background:var(--prl)}.si.gr{background:var(--okb)}.si.re{background:var(--erb)}.si.or{background:var(--wnb)}.si.bl{background:var(--infb)}
.sv{font-size:26px;font-weight:800;color:var(--tx);line-height:1.1}
.sl{font-size:12.5px;color:var(--tx2);font-weight:500;margin-top:3px}
.st{font-size:11px;font-weight:600;font-family:var(--mo);display:flex;align-items:center;gap:3px;margin-top:8px}
.st.up{color:var(--ok)}.st.dn{color:var(--er)}.st.nu{color:var(--tx2)}
/* BADGE */
.bx{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:20px;font-size:11.5px;font-weight:600;white-space:nowrap}
.bx.present,.bx.active,.bx.granted{background:var(--okb);color:var(--ok)}
.bx.absent,.bx.denied,.bx.inactive{background:var(--erb);color:var(--er)}
.bx.leave,.bx.warning{background:var(--wnb);color:var(--wn)}
.bx.info{background:var(--infb);color:var(--inf)}
.bx.hi{background:#fdf4ff;color:var(--pr)}
.bx.dot::before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block}
/* TABLE */
.tw{overflow-x:auto}
.dt{width:100%;border-collapse:collapse}
.dt th{text-align:left;padding:10px 14px;font-size:11.5px;font-weight:700;color:var(--tx2);text-transform:uppercase;letter-spacing:.06em;background:var(--sf2);border-bottom:1px solid var(--bd);white-space:nowrap}
.dt td{padding:12px 14px;border-bottom:1px solid var(--bd);font-size:13.5px;color:var(--tx);vertical-align:middle}
.dt tbody tr:last-child td{border-bottom:none}
.dt tbody tr{transition:background .1s;cursor:pointer}
.dt tbody tr:hover{background:#faf9ff}
.ec{display:flex;align-items:center;gap:10px}
.av{width:32px;height:32px;border-radius:9px;flex-shrink:0;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}
.av0{background:var(--prl);color:var(--pr)}.av1{background:var(--okb);color:var(--ok)}
.av2{background:var(--infb);color:var(--inf)}.av3{background:#fff7ed;color:#ea580c}
.av4{background:#fdf4ff;color:#9333ea}.av5{background:var(--erb);color:var(--er)}
.av6{background:#f0fdf4;color:#16a34a}.av7{background:#f0f9ff;color:#0284c7}
.en{font-weight:600;font-size:13.5px;color:var(--tx)}
.es{font-size:11.5px;color:var(--tx2)}
/* FORM */
.fg{display:flex;flex-direction:column;gap:5px}
.fgr{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.fl{font-size:12px;font-weight:600;color:var(--tx2);text-transform:uppercase;letter-spacing:.05em}
.fc{padding:9px 12px;border:1px solid var(--bd2);border-radius:var(--rs);background:var(--sf);font-size:13.5px;font-family:var(--fn);color:var(--tx);outline:none;transition:border-color .15s,box-shadow .15s;width:100%}
.fc:focus{border-color:var(--pr);box-shadow:0 0 0 3px rgba(124,58,237,.1)}
.fc::placeholder{color:var(--tx3)}
/* SEARCH */
.srch{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--bd2);border-radius:var(--rs);background:var(--sf);min-width:200px}
.srch input{border:none;outline:none;font-size:13px;font-family:var(--fn);background:none;color:var(--tx);width:140px}
.srch input::placeholder{color:var(--tx3)}
/* MODAL */
.mb{position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:200;padding:20px;animation:fi .15s}
@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes su{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
.mo{background:var(--sf);border-radius:var(--r);border:1px solid var(--bd);box-shadow:var(--shm);width:100%;max-width:480px;animation:su .2s;max-height:90vh;overflow-y:auto}
.moh{padding:18px 20px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}
.mot{font-size:16px;font-weight:700;color:var(--tx)}
.moc{width:30px;height:30px;border-radius:var(--rx);border:1px solid var(--bd);background:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--tx2);transition:background .15s}
.moc:hover{background:var(--sf2)}
.mob{padding:20px}
.mof{padding:14px 20px;border-top:1px solid var(--bd);display:flex;justify-content:flex-end;gap:8px}
/* TOAST */
.tc{position:fixed;top:20px;right:20px;z-index:999;display:flex;flex-direction:column;gap:8px}
.to{background:var(--sf);border:1px solid var(--bd);border-radius:var(--rs);box-shadow:var(--shm);padding:12px 16px;min-width:260px;max-width:360px;display:flex;align-items:center;gap:10px;font-size:13px;font-weight:500;animation:si .25s;border-left:3px solid var(--ok)}
.to.error{border-left-color:var(--er)}.to.warning{border-left-color:var(--wn)}
@keyframes si{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
/* PROGRESS */
.pb{height:6px;background:var(--sf2);border-radius:10px;overflow:hidden}
.pf{height:100%;border-radius:10px;transition:width 1s ease}
/* TAG */
.tg{display:inline-flex;align-items:center;padding:2px 8px;border-radius:20px;font-size:11px;font-weight:600;background:var(--prl);color:var(--pr)}
/* EMPTY */
.es2{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;text-align:center;color:var(--tx2)}
/* TABS */
.tabs{display:flex;gap:0;border-bottom:1px solid var(--bd);margin-bottom:20px}
.tab{padding:10px 16px;font-size:13px;font-weight:600;cursor:pointer;color:var(--tx2);border-bottom:2px solid transparent;transition:all .15s;margin-bottom:-1px}
.tab:hover{color:var(--tx)}
.tab.act{color:var(--pr);border-bottom-color:var(--pr)}
/* TOGGLE */
.tgl{width:44px;height:24px;border-radius:12px;background:var(--sf3);cursor:pointer;position:relative;transition:background .2s;flex-shrink:0}
.tgl.on{background:var(--pr)}
.tgk{width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:var(--sh);position:absolute;top:3px;left:3px;transition:left .2s}
.tgl.on .tgk{left:23px}
/* FILTER SELECT */
.fs{padding:7px 10px;border:1px solid var(--bd2);border-radius:var(--rs);background:var(--sf);font-size:13px;font-family:var(--fn);color:var(--tx);outline:none;cursor:pointer}
/* LOGIN */
.lp{min-height:100vh;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:24px}
.lc{background:var(--sf);border:1px solid var(--bd);border-radius:20px;box-shadow:var(--shm);width:100%;max-width:420px;padding:40px}
/* ZONE */
.zc{border:1px solid var(--bd);border-radius:var(--rs);padding:14px;background:var(--sf);cursor:pointer;transition:all .15s}
.zc:hover,.zc.sel{border-color:var(--pr);box-shadow:var(--sh)}
.zc.sel{background:var(--prl)}
/* BIO */
.bio{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:20px;display:flex;flex-direction:column;align-items:center;gap:14px}
.bir{width:90px;height:90px;border-radius:50%;border:3px solid var(--bd2);display:flex;align-items:center;justify-content:center;font-size:40px;transition:all .3s}
.bir.sc{border-color:var(--pr);animation:bp 1.2s ease-in-out infinite}
.bir.ok{border-color:var(--ok)}
@keyframes bp{0%,100%{box-shadow:0 0 0 0 rgba(124,58,237,.3)}50%{box-shadow:0 0 0 14px rgba(124,58,237,0)}}
/* DONUT */
.dw{position:relative;width:130px;height:130px}
.dc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.lr{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.ld{width:10px;height:10px;border-radius:3px;flex-shrink:0}
/* SETTINGS */
.sss{margin-bottom:28px}
.sst{font-size:15px;font-weight:700;margin-bottom:14px;padding-bottom:8px;border-bottom:1px solid var(--bd)}
.ssr{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--bd)}
.ssr:last-child{border-bottom:none}
.ssl{font-size:13.5px;font-weight:500}
.ssd{font-size:12px;color:var(--tx2);margin-top:2px}
/* DEPT/SHIFT CARD */
.dcard{cursor:pointer;transition:box-shadow .15s,transform .15s}
.dcard:hover{box-shadow:var(--shm)!important;transform:translateY(-2px)}
.add-card{cursor:pointer;border:2px dashed var(--bd2)!important;background:transparent!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;min-height:160px;transition:border-color .15s!important}
.add-card:hover{border-color:var(--pr)!important}
@media(max-width:900px){.sr{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.sr{grid-template-columns:1fr}.fgr{grid-template-columns:1fr}}
`;

/* ─── DATA ─────────────────────────────────────── */
const AVC = ["av0","av1","av2","av3","av4","av5","av6","av7"];
const ALL_DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const ACCESS_LEVELS = ["Level 1","Level 2","Level 3","Level 4","Level 5"];

const DC = [
  {bg:"#ede9fe",tx:"#7c3aed"},{bg:"#ecfdf5",tx:"#059669"},
  {bg:"#eff6ff",tx:"#2563eb"},{bg:"#fff7ed",tx:"#ea580c"},
  {bg:"#fdf4ff",tx:"#9333ea"},{bg:"#fef2f2",tx:"#dc2626"},
];
const SC = [
  {bg:"#ede9fe",tx:"#7c3aed"},{bg:"#ecfdf5",tx:"#059669"},
  {bg:"#fff7ed",tx:"#ea580c"},{bg:"#eff6ff",tx:"#2563eb"},
];
const AG = [
  "linear-gradient(135deg,#7c3aed,#2563eb)",
  "linear-gradient(135deg,#059669,#14b8a6)",
  "linear-gradient(135deg,#ea580c,#f59e0b)",
  "linear-gradient(135deg,#dc2626,#fb7185)",
  "linear-gradient(135deg,#0f172a,#334155)",
];

const INIT_EMPS = [
  {id:"EMP001",name:"Arjun Sharma",  ini:"AS",dept:"Engineering",role:"Senior Developer", shift:"Morning Shift", status:"Active",  access:"Level 3",join:"2022-03-15",phone:"9876543210",email:"arjun@co.com",  av:"av0"},
  {id:"EMP002",name:"Priya Nair",    ini:"PN",dept:"HR",          role:"HR Manager",       shift:"Morning Shift", status:"Active",  access:"Level 4",join:"2021-07-20",phone:"9876543211",email:"priya@co.com",  av:"av1"},
  {id:"EMP003",name:"Rohan Mehta",   ini:"RM",dept:"Finance",     role:"Analyst",          shift:"General Shift", status:"Active",  access:"Level 2",join:"2023-01-10",phone:"9876543212",email:"rohan@co.com",  av:"av2"},
  {id:"EMP004",name:"Sneha Iyer",    ini:"SI",dept:"Engineering", role:"QA Engineer",      shift:"Evening Shift", status:"On Leave",access:"Level 2",join:"2022-11-05",phone:"9876543213",email:"sneha@co.com",  av:"av3"},
  {id:"EMP005",name:"Vikram Rao",    ini:"VR",dept:"Operations",  role:"Team Lead",        shift:"Morning Shift", status:"Active",  access:"Level 3",join:"2020-05-18",phone:"9876543214",email:"vikram@co.com", av:"av4"},
  {id:"EMP006",name:"Ananya Pillai", ini:"AP",dept:"Engineering", role:"Frontend Dev",     shift:"Morning Shift", status:"Active",  access:"Level 2",join:"2023-06-01",phone:"9876543215",email:"ananya@co.com", av:"av5"},
  {id:"EMP007",name:"Karthik Bose",  ini:"KB",dept:"Security",   role:"Security Lead",    shift:"Night Shift",   status:"Active",  access:"Level 5",join:"2019-12-12",phone:"9876543216",email:"karthik@co.com",av:"av6"},
  {id:"EMP008",name:"Meera Joshi",   ini:"MJ",dept:"Finance",    role:"CFO",              shift:"General Shift", status:"Active",  access:"Level 5",join:"2018-08-30",phone:"9876543217",email:"meera@co.com",  av:"av7"},
];
const INIT_ATT = [
  {empId:"EMP001",name:"Arjun Sharma", checkIn:"09:02",checkOut:null,   breaks:[{s:"13:05",e:"13:35"}],status:"Present", method:"Fingerprint"},
  {empId:"EMP002",name:"Priya Nair",   checkIn:"08:55",checkOut:"17:00",breaks:[{s:"13:00",e:"13:30"}],status:"Present", method:"Face ID"},
  {empId:"EMP003",name:"Rohan Mehta",  checkIn:"09:30",checkOut:null,   breaks:[],                    status:"Present", method:"RFID"},
  {empId:"EMP004",name:"Sneha Iyer",   checkIn:null,   checkOut:null,   breaks:[],                    status:"On Leave",method:"—"},
  {empId:"EMP005",name:"Vikram Rao",   checkIn:"08:45",checkOut:"17:15",breaks:[{s:"13:10",e:"13:45"}],status:"Present", method:"Fingerprint"},
  {empId:"EMP006",name:"Ananya Pillai",checkIn:"09:10",checkOut:null,   breaks:[{s:"13:00",e:"13:25"}],status:"Present", method:"Face ID"},
  {empId:"EMP007",name:"Karthik Bose", checkIn:null,   checkOut:null,   breaks:[],                    status:"Absent",  method:"—"},
  {empId:"EMP008",name:"Meera Joshi",  checkIn:"10:00",checkOut:"18:00",breaks:[{s:"13:30",e:"14:00"}],status:"Present", method:"RFID"},
];
const INIT_LOGS = [
  {id:1,emp:"Arjun Sharma", zone:"Server Room",      time:"09:05",action:"Entry",status:"Granted"},
  {id:2,emp:"Unknown",       zone:"Finance Vault",    time:"09:12",action:"Entry",status:"Denied"},
  {id:3,emp:"Priya Nair",    zone:"HR Office",        time:"08:56",action:"Entry",status:"Granted"},
  {id:4,emp:"Vikram Rao",    zone:"Operations Hub",   time:"08:47",action:"Entry",status:"Granted"},
  {id:5,emp:"Karthik Bose",  zone:"Security Control", time:"08:30",action:"Entry",status:"Granted"},
  {id:6,emp:"Rohan Mehta",   zone:"Server Room",      time:"09:45",action:"Entry",status:"Denied"},
  {id:7,emp:"Meera Joshi",   zone:"Finance Vault",    time:"10:02",action:"Entry",status:"Granted"},
  {id:8,emp:"Ananya Pillai", zone:"Engineering Lab",  time:"09:12",action:"Entry",status:"Granted"},
];
const ZONES = [
  {id:"Z1",name:"Main Entrance",   status:"Active",        cameras:4,auth:8,  icon:"🚪"},
  {id:"Z2",name:"Server Room",     status:"High Security", cameras:6,auth:3,  icon:"🖥️"},
  {id:"Z3",name:"Finance Vault",   status:"High Security", cameras:4,auth:2,  icon:"🏦"},
  {id:"Z4",name:"HR Office",       status:"Active",        cameras:2,auth:5,  icon:"💼"},
  {id:"Z5",name:"Engineering Lab", status:"Active",        cameras:3,auth:6,  icon:"⚙️"},
  {id:"Z6",name:"Operations Hub",  status:"Active",        cameras:2,auth:7,  icon:"📋"},
];
const WEEKLY = [
  {day:"Mon",p:6,a:1,l:1},{day:"Tue",p:7,a:1,l:0},{day:"Wed",p:5,a:2,l:1},
  {day:"Thu",p:7,a:0,l:1},{day:"Fri",p:6,a:1,l:1},{day:"Sat",p:3,a:4,l:1},{day:"Sun",p:0,a:8,l:0},
];
const INIT_DEPTS = [
  {id:"D1",name:"Engineering", head:"Arjun Sharma", headId:"EMP001",desc:"Product dev & QA",          loc:"Floor 3", color:0,status:"Active"},
  {id:"D2",name:"HR",          head:"Priya Nair",   headId:"EMP002",desc:"Recruitment & relations",   loc:"Floor 1", color:1,status:"Active"},
  {id:"D3",name:"Finance",     head:"Meera Joshi",  headId:"EMP008",desc:"Accounting & payroll",      loc:"Floor 2", color:2,status:"Active"},
  {id:"D4",name:"Operations",  head:"Vikram Rao",   headId:"EMP005",desc:"Day-to-day operations",     loc:"Floor 2", color:3,status:"Active"},
  {id:"D5",name:"Security",    head:"Karthik Bose", headId:"EMP007",desc:"Physical & digital security",loc:"Ground", color:4,status:"Active"},
];
const INIT_SHIFTS = [
  {id:"S1",name:"Morning Shift", start:"08:00",end:"17:00",brk:60,grace:15,days:["Mon","Tue","Wed","Thu","Fri"],        color:0,status:"Active",desc:"Standard day shift"},
  {id:"S2",name:"Evening Shift", start:"14:00",end:"23:00",brk:45,grace:15,days:["Mon","Tue","Wed","Thu","Fri"],        color:1,status:"Active",desc:"Afternoon to night"},
  {id:"S3",name:"Night Shift",   start:"22:00",end:"07:00",brk:60,grace:20,days:["Mon","Tue","Wed","Thu","Fri","Sat"],  color:2,status:"Active",desc:"Overnight operations"},
  {id:"S4",name:"General Shift", start:"10:00",end:"19:00",brk:60,grace:30,days:["Mon","Tue","Wed","Thu","Fri"],        color:3,status:"Active",desc:"Flexible hours"},
];

/* ─── HELPERS ─────────────────────────────────── */
let ec=9,dc=6,sc=5;
const newEid=()=>`EMP${String(ec++).padStart(3,"0")}`;
const newDid=()=>`D${dc++}`;
const newSid=()=>`S${sc++}`;
const ini=n=>n.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
const pt=t=>{const[h,m]=t.split(":").map(Number);return h*60+m;};
const fm=m=>{if(m<=0)return"0h 0m";return`${Math.floor(m/60)}h ${m%60}m`;};
function calcW(ci,co,brs){
  if(!ci)return{g:"—",b:"—",n:"—"};
  const end=co?pt(co):new Date().getHours()*60+new Date().getMinutes();
  const g=end-pt(ci);
  const b=brs.reduce((a,x)=>x.e?a+(pt(x.e)-pt(x.s)):a,0);
  return{g:fm(g),b:fm(b),n:fm(g-b)};
}
function shiftDur(s,e){
  if(!s||!e)return"—";
  const sm=pt(s),em=pt(e),d=em>sm?em-sm:1440-sm+em;
  return fm(d);
}
function shiftNet(s,e,brk){
  if(!s||!e)return"—";
  const sm=pt(s),em=pt(e),d=em>sm?em-sm:1440-sm+em;
  return fm(d-brk);
}

/* ─── SMALL COMPONENTS ────────────────────────── */
function Toast({toasts,rm}){
  return(
    <div className="tc">
      {toasts.map(t=>(
        <div key={t.id} className={`to ${t.type||""}`} onClick={()=>rm(t.id)}>
          <span style={{fontSize:16}}>{t.type==="error"?"❌":t.type==="warning"?"⚠️":"✅"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

function Stat({icon,val,label,trend,tt="nu",col="pu"}){
  return(
    <div className="sc">
      <div className={`si ${col}`}>{icon}</div>
      <div className="sv">{val}</div>
      <div className="sl">{label}</div>
      {trend&&<div className={`st ${tt}`}>{tt==="up"?"↑":tt==="dn"?"↓":"•"} {trend}</div>}
    </div>
  );
}

function Toggle({on,set}){return(<div className={`tgl ${on?"on":""}`} onClick={()=>set(!on)}><div className="tgk"/></div>);}

function DonutChart({data}){
  const total=data.reduce((a,d)=>a+d.v,0)||1;
  const r=50,cx=65,cy=65,C=2*Math.PI*r;
  let off=0;
  return(
    <div style={{display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
      <div className="dw">
        <svg width="130" height="130" viewBox="0 0 130 130">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--sf2)" strokeWidth="14"/>
          {data.map((d,i)=>{
            const pct=d.v/total,dash=pct*C;
            const el=(<circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.col}
              strokeWidth="14" strokeDasharray={`${dash} ${C-dash}`}
              strokeDashoffset={C*(-off+.25)} strokeLinecap="round"/>);
            off+=pct;return el;
          })}
        </svg>
        <div className="dc">
          <div style={{fontSize:22,fontWeight:800,color:"var(--tx)"}}>{total}</div>
          <div style={{fontSize:11,color:"var(--tx2)"}}>Total</div>
        </div>
      </div>
      <div style={{flex:1,minWidth:120}}>
        {data.map((d,i)=>(
          <div key={i} className="lr">
            <div className="ld" style={{background:d.col}}/>
            <span style={{flex:1,fontSize:13,color:"var(--tx2)"}}>{d.l}</span>
            <span style={{fontSize:13,fontWeight:700,fontFamily:"var(--mo)"}}>{d.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WeekChart({data}){
  const max=Math.max(...data.map(d=>d.p+d.a+d.l));
  const h=v=>`${Math.round((v/max)*90)}px`;
  return(
    <div>
      <div style={{display:"flex",gap:8,alignItems:"flex-end",height:110}}>
        {data.map((d,i)=>(
          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
            <div style={{width:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end",height:96,gap:1}}>
              <div style={{height:h(d.a),background:"#fca5a5",borderRadius:"3px 3px 0 0",minHeight:d.a?3:0}}/>
              <div style={{height:h(d.l),background:"#fcd34d",borderRadius:"3px 3px 0 0",minHeight:d.l?3:0}}/>
              <div style={{height:h(d.p),background:"var(--pr)",borderRadius:"3px 3px 0 0",minHeight:d.p?3:0}}/>
            </div>
            <div style={{fontSize:10,color:"var(--tx2)",fontWeight:600}}>{d.day}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:12,marginTop:10}}>
        {[["var(--pr)","Present"],["#fcd34d","Late"],["#fca5a5","Absent"]].map(([c,l])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:4}}>
            <div style={{width:8,height:8,borderRadius:2,background:c}}/>
            <span style={{fontSize:11,color:"var(--tx2)"}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bio({emps,onPunch}){
  const [eid,setEid]=useState(emps[0]?.id||"");
  const [mode,setMode]=useState("Check In");
  const [state,setSt]=useState("idle");
  const [last,setLast]=useState(null);
  const scan=()=>{
    if(state==="scanning")return;
    setSt("scanning");
    setTimeout(()=>{
      const emp=emps.find(e=>e.id===eid);
      const p={empId:eid,emp:emp?.name||"Unknown",mode,time:new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})};
      setSt("success");setLast(p);onPunch&&onPunch(p);
      setTimeout(()=>setSt("idle"),2500);
    },1800);
  };
  return(
    <div className="bio">
      <div style={{fontSize:11,fontWeight:700,color:"var(--tx2)",letterSpacing:".1em",textTransform:"uppercase"}}>Biometric Terminal</div>
      <div className={`bir ${state==="scanning"?"sc":state==="success"?"ok":""}`}>
        {state==="scanning"?"⏳":state==="success"?"✅":"👆"}
      </div>
      <div style={{fontSize:12,color:state==="success"?"var(--ok)":state==="scanning"?"var(--pr)":"var(--tx2)",fontWeight:600,fontFamily:"var(--mo)",textAlign:"center"}}>
        {state==="scanning"?"SCANNING…":state==="success"?`✓ ${last?.mode} — ${last?.emp}`:"READY TO SCAN"}
      </div>
      <select className="fc" value={eid} onChange={e=>setEid(e.target.value)} disabled={state==="scanning"}>
        {emps.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}
      </select>
      <select className="fc" value={mode} onChange={e=>setMode(e.target.value)} disabled={state==="scanning"}>
        {["Check In","Check Out","Break Start","Break End"].map(m=><option key={m}>{m}</option>)}
      </select>
      <button className="btn bp" style={{width:"100%"}} onClick={scan} disabled={state==="scanning"}>
        {state==="scanning"?"Scanning…":"Simulate Scan"}
      </button>
      {last&&state!=="scanning"&&(
        <div style={{width:"100%",padding:"8px 10px",background:"var(--okb)",borderRadius:"var(--rx)",border:"1px solid #6ee7b7",fontSize:12,color:"var(--ok)",fontWeight:600}}>
          ✓ {last.mode} — {last.emp} at {last.time}
        </div>
      )}
    </div>
  );
}

function ConfirmModal({title,msg,onOk,onClose,danger}){
  return(
    <div className="mb" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mo" style={{maxWidth:360}}>
        <div className="moh"><div className="mot">{title}</div><button className="moc" onClick={onClose}>×</button></div>
        <div className="mob"><p style={{fontSize:14,color:"var(--tx2)"}} dangerouslySetInnerHTML={{__html:msg}}/></div>
        <div className="mof">
          <button className="btn bo" onClick={onClose}>Cancel</button>
          <button className={`btn ${danger?"bd2":"bp"}`} onClick={onOk}>{danger?"Delete":"Confirm"}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── EMPLOYEE MODAL ──────────────────────────── */
function EmpModal({emp,depts,shifts,onClose,onSave}){
  const dList=depts.length?depts.map(d=>d.name):["Engineering","HR","Finance","Operations","Security"];
  const sList=shifts.length?shifts.map(s=>s.name):["Morning Shift","Evening Shift","Night Shift","General Shift"];
  const [f,setF]=useState(emp||{name:"",dept:dList[0],role:"",shift:sList[0],status:"Active",access:"Level 2",phone:"",email:""});
  const set=(k,v)=>setF(p=>({...p,[k]:v}));
  const ok=f.name.trim()&&f.role.trim()&&f.email.trim();
  return(
    <div className="mb" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mo">
        <div className="moh"><div className="mot">{emp?"Edit Employee":"Add Employee"}</div><button className="moc" onClick={onClose}>×</button></div>
        <div className="mob">
          <div style={{display:"grid",gap:14}}>
            <div className="fg"><label className="fl">Full Name *</label><input className="fc" placeholder="e.g. Rahul Kumar" value={f.name} onChange={e=>set("name",e.target.value)}/></div>
            <div className="fgr">
              <div className="fg"><label className="fl">Department</label>
                <select className="fc" value={f.dept} onChange={e=>set("dept",e.target.value)}>
                  {dList.map(d=><option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="fg"><label className="fl">Role *</label><input className="fc" placeholder="Developer" value={f.role} onChange={e=>set("role",e.target.value)}/></div>
            </div>
            <div className="fgr">
              <div className="fg"><label className="fl">Shift</label>
                <select className="fc" value={f.shift} onChange={e=>set("shift",e.target.value)}>
                  {sList.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="fg"><label className="fl">Access Level</label>
                <select className="fc" value={f.access} onChange={e=>set("access",e.target.value)}>
                  {ACCESS_LEVELS.map(l=><option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div className="fgr">
              <div className="fg"><label className="fl">Email *</label><input className="fc" placeholder="email@co.com" value={f.email} onChange={e=>set("email",e.target.value)}/></div>
              <div className="fg"><label className="fl">Phone</label><input className="fc" placeholder="9876543210" value={f.phone} onChange={e=>set("phone",e.target.value)}/></div>
            </div>
            <div className="fg"><label className="fl">Status</label>
              <select className="fc" value={f.status} onChange={e=>set("status",e.target.value)}>
                {["Active","On Leave","Inactive"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="mof">
          <button className="btn bo" onClick={onClose}>Cancel</button>
          <button className="btn bp" onClick={()=>{if(ok){onSave(f);onClose();}}} disabled={!ok}>{emp?"Save Changes":"Add Employee"}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── DEPT MODAL ──────────────────────────────── */
function DeptModal({dept,emps,onClose,onSave}){
  const [f,setF]=useState(dept||{name:"",head:"",headId:"",desc:"",loc:"",color:0,status:"Active"});
  const set=(k,v)=>setF(p=>({...p,[k]:v}));
  const ok=f.name.trim();
  return(
    <div className="mb" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mo">
        <div className="moh"><div className="mot">{dept?"Edit Department":"Add Department"}</div><button className="moc" onClick={onClose}>×</button></div>
        <div className="mob">
          <div style={{display:"grid",gap:14}}>
            <div className="fg"><label className="fl">Department Name *</label><input className="fc" placeholder="e.g. Marketing" value={f.name} onChange={e=>set("name",e.target.value)}/></div>
            <div className="fg"><label className="fl">Description</label><input className="fc" placeholder="Short description" value={f.desc} onChange={e=>set("desc",e.target.value)}/></div>
            <div className="fgr">
              <div className="fg"><label className="fl">Department Head</label>
                <select className="fc" value={f.headId} onChange={e=>{const emp=emps.find(x=>x.id===e.target.value);set("headId",e.target.value);set("head",emp?.name||"");}}>
                  <option value="">— Select —</option>
                  {emps.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>
              <div className="fg"><label className="fl">Location</label><input className="fc" placeholder="e.g. Floor 2" value={f.loc} onChange={e=>set("loc",e.target.value)}/></div>
            </div>
            <div className="fgr">
              <div className="fg"><label className="fl">Color Theme</label>
                <div style={{display:"flex",gap:8,marginTop:6}}>
                  {DC.map((c,i)=>(
                    <div key={i} onClick={()=>set("color",i)} style={{width:26,height:26,borderRadius:6,background:c.bg,border:`2px solid ${f.color===i?c.tx:"transparent"}`,cursor:"pointer",transition:"border .15s"}}/>
                  ))}
                </div>
              </div>
              <div className="fg"><label className="fl">Status</label>
                <select className="fc" value={f.status} onChange={e=>set("status",e.target.value)}>
                  <option>Active</option><option>Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="mof">
          <button className="btn bo" onClick={onClose}>Cancel</button>
          <button className="btn bp" onClick={()=>{if(ok){onSave(f);onClose();}}} disabled={!ok}>{dept?"Save Changes":"Add Department"}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── SHIFT MODAL ─────────────────────────────── */
function ShiftModal({shift,onClose,onSave}){
  const [f,setF]=useState(shift||{name:"",start:"09:00",end:"18:00",brk:60,grace:15,days:["Mon","Tue","Wed","Thu","Fri"],color:0,status:"Active",desc:""});
  const set=(k,v)=>setF(p=>({...p,[k]:v}));
  const toggleDay=d=>setF(p=>({...p,days:p.days.includes(d)?p.days.filter(x=>x!==d):[...p.days,d]}));
  const ok=f.name.trim()&&f.start&&f.end;
  const dur=shiftDur(f.start,f.end);
  const net=shiftNet(f.start,f.end,f.brk);
  return(
    <div className="mb" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mo" style={{maxWidth:520}}>
        <div className="moh"><div className="mot">{shift?"Edit Shift":"Add Shift"}</div><button className="moc" onClick={onClose}>×</button></div>
        <div className="mob">
          <div style={{display:"grid",gap:14}}>
            <div className="fg"><label className="fl">Shift Name *</label><input className="fc" placeholder="e.g. Morning Shift" value={f.name} onChange={e=>set("name",e.target.value)}/></div>
            <div className="fg"><label className="fl">Description</label><input className="fc" placeholder="Short description" value={f.desc} onChange={e=>set("desc",e.target.value)}/></div>
            <div className="fgr">
              <div className="fg"><label className="fl">Start Time *</label><input className="fc" type="time" value={f.start} onChange={e=>set("start",e.target.value)}/></div>
              <div className="fg"><label className="fl">End Time *</label><input className="fc" type="time" value={f.end} onChange={e=>set("end",e.target.value)}/></div>
            </div>
            <div className="fgr">
              <div className="fg"><label className="fl">Break (mins)</label><input className="fc" type="number" min="0" max="180" value={f.brk} onChange={e=>set("brk",parseInt(e.target.value)||0)}/></div>
              <div className="fg"><label className="fl">Grace Period (mins)</label><input className="fc" type="number" min="0" max="60" value={f.grace} onChange={e=>set("grace",parseInt(e.target.value)||0)}/></div>
            </div>
            <div style={{background:"var(--prl)",borderRadius:"var(--rs)",padding:"12px 16px",display:"flex",gap:20,flexWrap:"wrap"}}>
              {[["Duration",dur],["Net Work",net],["Grace",`${f.grace} min`]].map(([k,v])=>(
                <div key={k}><div style={{fontSize:10,color:"var(--pr)",fontWeight:700,textTransform:"uppercase",letterSpacing:".05em"}}>{k}</div><div style={{fontSize:15,fontWeight:800,color:"var(--prd)",fontFamily:"var(--mo)"}}>{v}</div></div>
              ))}
            </div>
            <div className="fg"><label className="fl">Working Days</label>
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:4}}>
                {ALL_DAYS.map(d=>(
                  <div key={d} onClick={()=>toggleDay(d)} style={{padding:"5px 10px",borderRadius:"var(--rx)",cursor:"pointer",fontSize:12,fontWeight:600,border:"1px solid",transition:"all .15s",background:f.days.includes(d)?"var(--pr)":"var(--sf)",color:f.days.includes(d)?"#fff":"var(--tx2)",borderColor:f.days.includes(d)?"var(--pr)":"var(--bd2)"}}>{d}</div>
                ))}
              </div>
            </div>
            <div className="fgr">
              <div className="fg"><label className="fl">Color</label>
                <div style={{display:"flex",gap:8,marginTop:6}}>
                  {SC.map((c,i)=>(
                    <div key={i} onClick={()=>set("color",i)} style={{width:26,height:26,borderRadius:6,background:c.bg,border:`2px solid ${f.color===i?c.tx:"transparent"}`,cursor:"pointer",transition:"border .15s"}}/>
                  ))}
                </div>
              </div>
              <div className="fg"><label className="fl">Status</label>
                <select className="fc" value={f.status} onChange={e=>set("status",e.target.value)}>
                  <option>Active</option><option>Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="mof">
          <button className="btn bo" onClick={onClose}>Cancel</button>
          <button className="btn bp" onClick={()=>{if(ok){onSave(f);onClose();}}} disabled={!ok}>{shift?"Save Changes":"Add Shift"}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── PAGES ───────────────────────────────────── */
function Dashboard({emps,att,logs,dashboardData,setPage}){
  const present=att.filter(a=>a.status==="Present").length;
  const absent=att.filter(a=>a.status==="Absent").length;
  const onLeave=att.filter(a=>a.status==="On Leave").length;
  const denied=logs.filter(l=>l.status==="Denied").length;
  const pct=emps.length ? Math.round(present/emps.length*100) : 0;
  const donut=[
    {l:"Present",v:present,col:"var(--pr)"},{l:"On Leave",v:onLeave,col:"#f59e0b"},{l:"Absent",v:absent,col:"#f87171"},
  ];
  const trends = dashboardData?.trends || {};
  const monthlyAttendance = trends.monthlyAttendance?.length ? trends.monthlyAttendance : [89, 90, 88, 91, 92, 90, 93, 94, 92];
  const monthlyPresent = monthlyAttendance.map((v)=>Math.max(20, Math.round(v * 4)));
  const monthlyAbsent = monthlyAttendance.map((v)=>Math.max(10, Math.round((100 - v) * 2.6)));
  const monthlyLate = monthlyAttendance.map((v,idx)=>Math.max(8, Math.round((100 - v) * 1.8) + (idx % 2 ? 6 : 0)));
  const maxMonthly = Math.max(...monthlyPresent, ...monthlyAbsent, ...monthlyLate, 1);
  const topCards = [
    { icon:"👥", value:emps.length, title:"Total Employee", trend:`↑ ${pct}% Present`, bg:"#fff6ec", iconBg:"#f59e0b", trendCol:"#16a34a" },
    { icon:"✅", value:present, title:"Checked In", trend:"↑ Active Now", bg:"#eef8ff", iconBg:"#0ea5e9", trendCol:"#0284c7" },
    { icon:"🏖️", value:onLeave, title:"On Leave", trend:"↓ Planned", bg:"#fff8e7", iconBg:"#fbbf24", trendCol:"#d97706" },
    { icon:"🚫", value:denied, title:"Denied Access", trend:"↓ Security", bg:"#eafaf3", iconBg:"#10b981", trendCol:"#059669" },
    { icon:"⏱️", value:`${pct}%`, title:"Attendance Rate", trend:"↑ Monthly", bg:"#fff1ef", iconBg:"#f97316", trendCol:"#dc2626" },
  ];
  const donutTotal = donut.reduce((s, d)=>s + d.v, 0);
  const monthLabels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep"];

  return(
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:34,fontWeight:800,letterSpacing:"-.02em",lineHeight:1.05,color:"#0f172a"}}>Dashboard</div>
          <div style={{marginTop:6,fontSize:13,color:"#64748b"}}>{new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"2-digit",year:"numeric"})}</div>
        </div>
        <button className="btn bp" style={{padding:"10px 16px",fontWeight:700}} onClick={()=>setPage("employees")}>+ Add Employee</button>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(6,minmax(140px,1fr))",gap:14,marginBottom:20}}>
        {topCards.map((item)=>(
          <div key={item.title} className="card" style={{padding:"16px 14px",background:item.bg}}>
            <div style={{width:40,height:40,borderRadius:22,background:item.iconBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:"#fff",marginBottom:12}}>{item.icon}</div>
            <div style={{fontSize:34,fontWeight:800,lineHeight:1,color:"#0f172a",marginBottom:8}}>{item.value}</div>
            <div style={{fontSize:14,fontWeight:700,color:"#1e293b"}}>{item.title}</div>
            <div style={{fontSize:12,fontWeight:700,color:item.trendCol,marginTop:6}}>{item.trend}</div>
          </div>
        ))}
        <div className="card" style={{padding:"16px 14px",display:"flex",flexDirection:"column",justifyContent:"space-between",background:"#f8fbff"}}>
          <div>
            <div style={{fontSize:26,marginBottom:6}}>📢</div>
            <div style={{fontSize:24,fontWeight:800,color:"#0f172a",lineHeight:1.1}}>Create Alert</div>
            <div style={{fontSize:13,color:"#64748b",marginTop:6}}>Send attendance or device notices to all employees.</div>
          </div>
          <button className="btn bp bsm" onClick={()=>setPage("settings")} style={{marginTop:12}}>Create Now</button>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1.55fr 1.05fr",gap:16,marginBottom:20}}>
        <div className="card">
          <div className="ch">
            <div className="ct">Attendance Structure</div>
            <button className="btn bo bsm" onClick={()=>setPage("reports")}>Download Report</button>
          </div>
          <div className="cb">
            <div style={{height:240,display:"flex",gap:10,alignItems:"end",paddingTop:8}}>
              {monthlyPresent.map((_,index)=>{
                const b1 = Math.round((monthlyPresent[index] / maxMonthly) * 180);
                const b2 = Math.round((monthlyAbsent[index] / maxMonthly) * 180);
                const b3 = Math.round((monthlyLate[index] / maxMonthly) * 180);
                return (
                  <div key={monthLabels[index] || index} style={{flex:1,minWidth:0,textAlign:"center"}}>
                    <div style={{height:190,display:"flex",alignItems:"end",justifyContent:"center",gap:4}}>
                      <div style={{width:9,height:`${b1}px`,borderRadius:999,background:"#2563eb"}}/>
                      <div style={{width:9,height:`${b2}px`,borderRadius:999,background:"#f97316"}}/>
                      <div style={{width:9,height:`${b3}px`,borderRadius:999,background:"#38bdf8"}}/>
                    </div>
                    <div style={{fontSize:11,color:"var(--tx3)",marginTop:8}}>{monthLabels[index] || ""}</div>
                  </div>
                );
              })}
            </div>
            <div style={{display:"flex",gap:18,alignItems:"center",justifyContent:"center",marginTop:14,fontSize:12,color:"#64748b",fontWeight:700,flexWrap:"wrap"}}>
              <span style={{display:"inline-flex",alignItems:"center",gap:6}}><span style={{width:9,height:9,borderRadius:99,background:"#2563eb",display:"inline-block"}}/>Present</span>
              <span style={{display:"inline-flex",alignItems:"center",gap:6}}><span style={{width:9,height:9,borderRadius:99,background:"#f97316",display:"inline-block"}}/>Absent</span>
              <span style={{display:"inline-flex",alignItems:"center",gap:6}}><span style={{width:9,height:9,borderRadius:99,background:"#38bdf8",display:"inline-block"}}/>Late</span>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="ch"><div className="ct">Company Attendance Mix</div><div className="cs">Today</div></div>
          <div className="cb">
            <DonutChart data={donut}/>
            <div style={{display:"grid",gap:8,marginTop:8}}>
              {donut.map((item)=>{
                const share = donutTotal ? Math.round((item.v / donutTotal) * 100) : 0;
                return (
                  <div key={item.l} style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:13}}>
                    <div style={{display:"inline-flex",alignItems:"center",gap:8,color:"#475569"}}><span style={{width:10,height:10,borderRadius:99,background:item.col,display:"inline-block"}}/>{item.l}</div>
                    <strong style={{color:"#0f172a"}}>{share}%</strong>
                  </div>
                );
              })}
            </div>
            <button className="btn bp" style={{width:"100%",justifyContent:"center",marginTop:14}} onClick={()=>setPage("reports")}>Download Report</button>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
        <div className="card">
          <div className="ch"><div className="ct">Recent Access Events</div><button className="btn bo bsm" onClick={()=>setPage("access")}>View All</button></div>
          <div style={{padding:"8px 0"}}>
            {logs.slice(0,6).map((log,index)=>(
              <div key={log.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:"1px solid var(--bd)"}}>
                <div style={{width:40,height:40,borderRadius:12,background:AG[index % AG.length],display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700}}>{log.status==="Granted"?"OK":"NO"}</div>
                <div style={{flex:1}}><div className="en">{log.emp}</div><div className="es">{log.zone}</div></div>
                <div style={{textAlign:"right"}}><span className={`bx ${log.status === "Granted" ? "granted" : "denied"}`}>{log.status}</span><div style={{fontSize:11,color:"var(--tx2)",marginTop:4}}>{log.time}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="ch"><div className="ct">Employee Attendance</div><button className="btn bo bsm" onClick={()=>setPage("attendance")}>Open Attendance</button></div>
          <div className="tw"><table className="dt">
          <thead><tr><th>Employee</th><th>In</th><th>Out</th><th>Net</th><th>Method</th><th>Status</th></tr></thead>
          <tbody>{att.slice(0,5).map(a=>{
            const c=calcW(a.checkIn,a.checkOut,a.breaks);
            const e=emps.find(x=>x.id===a.empId);
            return(<tr key={a.empId}>
              <td><div className="ec"><div className={`av ${e?.av||"av0"}`}>{ini(a.name)}</div><div><div className="en">{a.name}</div><div className="es">{a.empId}</div></div></div></td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--ok)"}}>{a.checkIn||"—"}</td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--tx2)"}}>{a.checkOut||(a.checkIn?"●":"—")}</td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:600,color:"var(--pr)"}}>{c.n}</td>
              <td style={{fontSize:12,color:"var(--tx2)"}}>{a.method}</td>
              <td><span className={`bx dot ${a.status==="Present"?"present":a.status==="Absent"?"absent":"leave"}`}>{a.status}</span></td>
            </tr>);
          })}</tbody>
          </table></div>
        </div>
      </div>

      <div className="card">
        <div className="ch"><div className="ct">Biometric Terminal</div><div className="bg"><button className="btn bo bsm" onClick={()=>setPage("settings")}>Device Settings</button><button className="btn bp bsm" onClick={()=>setPage("settings")}>Sync ESSL</button></div></div>
        <div className="cb"><Bio emps={emps}/></div>
      </div>
    </div>
  );
}

function AnnouncementPage({ dashboardData, onCreateAnnouncement, showToast }){
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({ title:"", message:"", audience:"All Employees", priority:"Medium" });
  const announcements = dashboardData?.announcements || [];
  const submit = async()=>{
    try{
      await onCreateAnnouncement(form);
      setForm({ title:"", message:"", audience:"All Employees", priority:"Medium" });
      setOpen(false);
      showToast("Announcement published!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to publish announcement","error");
    }
  };
  return <div>
    {open && <div className="mb" onClick={(e)=>e.target===e.currentTarget&&setOpen(false)}><div className="mo"><div className="moh"><div className="mot">Create Announcement</div><button className="moc" onClick={()=>setOpen(false)}>×</button></div><div className="mob" style={{display:"grid",gap:14}}><div className="fg"><label className="fl">Title</label><input className="fc" value={form.title} onChange={(e)=>setForm((p)=>({...p,title:e.target.value}))}/></div><div className="fg"><label className="fl">Message</label><textarea className="fc" rows="4" value={form.message} onChange={(e)=>setForm((p)=>({...p,message:e.target.value}))}/></div><div className="fgr"><div className="fg"><label className="fl">Audience</label><select className="fc" value={form.audience} onChange={(e)=>setForm((p)=>({...p,audience:e.target.value}))}><option>All Employees</option><option>Engineering</option><option>HR</option><option>Finance</option></select></div><div className="fg"><label className="fl">Priority</label><select className="fc" value={form.priority} onChange={(e)=>setForm((p)=>({...p,priority:e.target.value}))}><option>Low</option><option>Medium</option><option>High</option></select></div></div></div><div className="mof"><button className="btn bo" onClick={()=>setOpen(false)}>Cancel</button><button className="btn bp" onClick={submit} disabled={!form.title.trim() || !form.message.trim()}>Publish</button></div></div></div>}
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}><div><div className="ptt">Announcement Center</div><div className="pts">Create company-wide updates and internal broadcasts</div></div><button className="btn bp" onClick={()=>setOpen(true)}>+ New Announcement</button></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>{announcements.map((item,index)=><div className="card" key={item.id}><div className="ch"><div><div className="ct">{item.title}</div><div className="cs">{item.audience}</div></div><span className={`bx ${item.priority === "High" ? "denied" : item.priority === "Medium" ? "warning" : "info"}`}>{item.priority}</span></div><div className="cb"><div style={{fontSize:13,color:"var(--tx2)",marginBottom:14}}>{item.message}</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:34,height:34,borderRadius:10,background:AG[index % AG.length],display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700}}>AD</div><div><div style={{fontSize:12,fontWeight:700}}>Admin Broadcast</div><div style={{fontSize:10,color:"var(--tx3)"}}>{item.createdAt}</div></div></div><button className="btn bo bsm">Active</button></div></div></div>)}</div>
  </div>;
}

function RecruitmentPage({ dashboardData, onCreateApplicant, onUpdateApplicant, showToast }){
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({ name:"", role:"", status:"Pending", stage:"Screening", date:new Date().toISOString().slice(0,10) });
  const applicants = dashboardData?.applicants || [];
  const submit = async()=>{
    try{
      await onCreateApplicant(form);
      setOpen(false);
      setForm({ name:"", role:"", status:"Pending", stage:"Screening", date:new Date().toISOString().slice(0,10) });
      showToast("Applicant created!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to create applicant","error");
    }
  };
  const updateStatus = async(applicant,status)=>{
    try{
      await onUpdateApplicant(applicant.id,{ status });
      showToast("Applicant updated!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to update applicant","error");
    }
  };
  return <div>
    {open && <div className="mb" onClick={(e)=>e.target===e.currentTarget&&setOpen(false)}><div className="mo"><div className="moh"><div className="mot">Add Candidate</div><button className="moc" onClick={()=>setOpen(false)}>×</button></div><div className="mob" style={{display:"grid",gap:14}}><div className="fgr"><div className="fg"><label className="fl">Full Name</label><input className="fc" value={form.name} onChange={(e)=>setForm((p)=>({...p,name:e.target.value}))}/></div><div className="fg"><label className="fl">Role</label><input className="fc" value={form.role} onChange={(e)=>setForm((p)=>({...p,role:e.target.value}))}/></div></div><div className="fgr"><div className="fg"><label className="fl">Stage</label><select className="fc" value={form.stage} onChange={(e)=>setForm((p)=>({...p,stage:e.target.value}))}><option>Screening</option><option>Interview</option><option>Review</option><option>Offer</option></select></div><div className="fg"><label className="fl">Status</label><select className="fc" value={form.status} onChange={(e)=>setForm((p)=>({...p,status:e.target.value}))}><option>Pending</option><option>Approved</option><option>Rejected</option></select></div></div></div><div className="mof"><button className="btn bo" onClick={()=>setOpen(false)}>Cancel</button><button className="btn bp" onClick={submit} disabled={!form.name.trim() || !form.role.trim()}>Save</button></div></div></div>}
    <div className="sr"><Stat icon="🧑‍💼" val={applicants.length} label="Candidates" col="pu"/><Stat icon="✅" val={applicants.filter((a)=>a.status==="Approved").length} label="Approved" col="gr"/><Stat icon="⏳" val={applicants.filter((a)=>a.status==="Pending").length} label="Pending" col="or"/><Stat icon="❌" val={applicants.filter((a)=>a.status==="Rejected").length} label="Rejected" col="re"/></div>
    <div className="card"><div className="ch"><div><div className="ct">Recruitment Pipeline</div><div className="cs">Track applications and hiring decisions</div></div><button className="btn bp" onClick={()=>setOpen(true)}>+ Add Candidate</button></div><div className="tw"><table className="dt"><thead><tr><th>Candidate</th><th>Role</th><th>Stage</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>{applicants.map((app,index)=><tr key={app.id}><td><div className="ec"><div style={{width:34,height:34,borderRadius:10,background:AG[index % AG.length],display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700}}>{ini(app.name)}</div><div><div className="en">{app.name}</div><div className="es">Candidate #{app.id}</div></div></div></td><td>{app.role}</td><td><span className="tg">{app.stage}</span></td><td style={{fontFamily:"var(--mo)",fontSize:12}}>{app.date}</td><td><span className={`bx ${app.status === "Approved" ? "granted" : app.status === "Rejected" ? "denied" : "warning"}`}>{app.status}</span></td><td><div className="bg"><button className="btn bo bsm" onClick={()=>updateStatus(app,"Approved")}>Approve</button><button className="btn bd2 bsm" onClick={()=>updateStatus(app,"Rejected")}>Reject</button></div></td></tr>)}</tbody></table></div></div>
  </div>;
}

function SchedulePage({ dashboardData, onCreateEvent, showToast }){
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({ title:"", channel:"Google Meet", team:"Operations", time:"10:00 - 11:00", date:new Date().toISOString().slice(0,10) });
  const events = dashboardData?.events || [];
  const submit = async()=>{
    try{
      await onCreateEvent(form);
      setOpen(false);
      setForm({ title:"", channel:"Google Meet", team:"Operations", time:"10:00 - 11:00", date:new Date().toISOString().slice(0,10) });
      showToast("Event scheduled!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to schedule event","error");
    }
  };
  const days = Array.from({length: 35}, (_,i)=>i-2);
  return <div>
    {open && <div className="mb" onClick={(e)=>e.target===e.currentTarget&&setOpen(false)}><div className="mo"><div className="moh"><div className="mot">Create Event</div><button className="moc" onClick={()=>setOpen(false)}>×</button></div><div className="mob" style={{display:"grid",gap:14}}><div className="fg"><label className="fl">Title</label><input className="fc" value={form.title} onChange={(e)=>setForm((p)=>({...p,title:e.target.value}))}/></div><div className="fgr"><div className="fg"><label className="fl">Channel</label><input className="fc" value={form.channel} onChange={(e)=>setForm((p)=>({...p,channel:e.target.value}))}/></div><div className="fg"><label className="fl">Team</label><input className="fc" value={form.team} onChange={(e)=>setForm((p)=>({...p,team:e.target.value}))}/></div></div><div className="fgr"><div className="fg"><label className="fl">Time</label><input className="fc" value={form.time} onChange={(e)=>setForm((p)=>({...p,time:e.target.value}))}/></div><div className="fg"><label className="fl">Date</label><input className="fc" type="date" value={form.date} onChange={(e)=>setForm((p)=>({...p,date:e.target.value}))}/></div></div></div><div className="mof"><button className="btn bo" onClick={()=>setOpen(false)}>Cancel</button><button className="btn bp" onClick={submit} disabled={!form.title.trim()}>Create</button></div></div></div>}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}><div className="card"><div className="ch"><div><div className="ct">Schedule</div><div className="cs">Monthly event overview</div></div><button className="btn bp" onClick={()=>setOpen(true)}>+ Create New</button></div><div className="cb"><div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8,marginBottom:10}}>{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d)=><div key={d} style={{fontSize:11,color:"var(--tx3)",fontWeight:700,textAlign:"center"}}>{d}</div>)}</div><div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8}}>{days.map((offset,index)=>{ const date = new Date(); date.setDate(1 + offset); const active = events.some((e)=>e.date === date.toISOString().slice(0,10)); return <div key={index} style={{height:54,borderRadius:12,padding:8,background:active ? "var(--prl)" : "var(--sf2)",border:active ? "1px solid #c4b5fd" : "1px solid transparent",display:"flex",alignItems:"flex-start",justifyContent:"space-between",fontSize:12,fontWeight:600,color:offset < 0 ? "var(--tx3)" : "var(--tx)"}}><span>{date.getDate()}</span>{active && <span style={{width:7,height:7,borderRadius:99,background:"var(--pr)",marginTop:3}}/>}</div>;})}</div></div></div><div className="card"><div className="ch"><div><div className="ct">Upcoming Meetings</div><div className="cs">Team events and standups</div></div></div><div className="cb" style={{display:"grid",gap:10}}>{events.map((event,index)=><div key={event.id} style={{display:"grid",gridTemplateColumns:"44px 1fr auto",gap:12,alignItems:"center",padding:"10px 12px",background:index % 2 ? "var(--sf2)" : "#fafaff",borderRadius:12}}><div style={{width:44,height:44,borderRadius:12,background:AG[index % AG.length],display:"flex",alignItems:"center",justifyContent:"center",color:"#fff"}}>📍</div><div><div style={{fontWeight:700,fontSize:13}}>{event.title}</div><div style={{fontSize:11,color:"var(--tx2)"}}>{event.channel} · {event.team}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:11,color:"var(--tx2)"}}>{event.date}</div><div style={{fontFamily:"var(--mo)",fontSize:12,marginTop:4}}>{event.time}</div></div></div>)}</div></div></div>
  </div>;
}

function TaskPage({ dashboardData, onCreateTask, onUpdateTask, showToast }){
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({ title:"", category:"Operations", assignee:"Unassigned", status:"Pending" });
  const tasks = dashboardData?.tasks || [];
  const submit = async()=>{
    try{
      await onCreateTask(form);
      setOpen(false);
      setForm({ title:"", category:"Operations", assignee:"Unassigned", status:"Pending" });
      showToast("Task created!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to create task","error");
    }
  };
  const advance = async(task)=>{
    const next = task.status === "Pending" ? "In Progress" : task.status === "In Progress" ? "Completed" : "Completed";
    try{
      await onUpdateTask(task.id,{ status: next });
      showToast("Task updated!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to update task","error");
    }
  };
  return <div>
    {open && <div className="mb" onClick={(e)=>e.target===e.currentTarget&&setOpen(false)}><div className="mo"><div className="moh"><div className="mot">New Task</div><button className="moc" onClick={()=>setOpen(false)}>×</button></div><div className="mob" style={{display:"grid",gap:14}}><div className="fg"><label className="fl">Title</label><input className="fc" value={form.title} onChange={(e)=>setForm((p)=>({...p,title:e.target.value}))}/></div><div className="fgr"><div className="fg"><label className="fl">Category</label><input className="fc" value={form.category} onChange={(e)=>setForm((p)=>({...p,category:e.target.value}))}/></div><div className="fg"><label className="fl">Assignee</label><input className="fc" value={form.assignee} onChange={(e)=>setForm((p)=>({...p,assignee:e.target.value}))}/></div></div></div><div className="mof"><button className="btn bo" onClick={()=>setOpen(false)}>Cancel</button><button className="btn bp" onClick={submit} disabled={!form.title.trim()}>Add Task</button></div></div></div>}
    <div className="sr"><Stat icon="🧩" val={tasks.length} label="All Tasks" col="pu"/><Stat icon="⌛" val={tasks.filter((t)=>t.status==="Pending").length} label="Pending" col="or"/><Stat icon="🚀" val={tasks.filter((t)=>t.status==="In Progress").length} label="In Progress" col="bl"/><Stat icon="✅" val={tasks.filter((t)=>t.status==="Completed").length} label="Completed" col="gr"/></div>
    <div className="card"><div className="ch"><div><div className="ct">Task Board</div><div className="cs">Operational execution and follow-up</div></div><button className="btn bp" onClick={()=>setOpen(true)}>+ New Task</button></div><div className="cb" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>{["Pending","In Progress","Completed"].map((column,index)=><div key={column} style={{background:index===0?"#fff7ed":index===1?"#eff6ff":"#ecfdf5",borderRadius:16,padding:14}}><div style={{fontWeight:800,fontSize:14,marginBottom:12}}>{column}</div><div style={{display:"grid",gap:10}}>{tasks.filter((t)=>t.status===column).map((task,taskIndex)=><div key={task.id} style={{background:"#fff",borderRadius:14,padding:14,border:"1px solid var(--bd)"}}><div style={{display:"flex",justifyContent:"space-between",gap:10,marginBottom:8}}><div style={{fontWeight:700,fontSize:13}}>{task.title}</div><span className="tg">{task.category}</span></div><div style={{fontSize:11,color:"var(--tx2)",marginBottom:10}}>{task.assignee}</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{width:32,height:32,borderRadius:10,background:AG[(taskIndex + index) % AG.length],display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700}}>{ini(task.assignee)}</div><button className="btn bo bsm" onClick={()=>advance(task)} disabled={task.status === "Completed"}>{task.status === "Pending" ? "Start" : task.status === "In Progress" ? "Complete" : "Done"}</button></div></div>)}</div></div>)}</div></div>
  </div>;
}

function EmployeePage({ emps, setEmps, depts, shifts, showToast, onAddEmployee, onUpdateEmployee, onDeleteEmployee, globalSearch }){
  const [search,setSrch]=useState("");
  const [df,setDf]=useState("All");
  const [sf,setSf]=useState("All");
  const [modal,setModal]=useState(null);
  const [del,setDel]=useState(null);
  useEffect(()=>{setSrch(globalSearch || "");},[globalSearch]);
  const filtered=emps.filter(e=>(
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.id.toLowerCase().includes(search.toLowerCase()) ||
    e.dept.toLowerCase().includes(search.toLowerCase())
  )&&(df==="All"||e.dept===df)&&(sf==="All"||e.status===sf));
  const addE=async(f)=>{
    try{
      await onAddEmployee(f);
      showToast(`${f.name} added!`);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to add employee","error");
    }
  };
  const editE=async(orig,f)=>{
    try{
      await onUpdateEmployee(orig.id,f);
      showToast("Updated!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to update employee","error");
    }
  };
  const delE=async(id)=>{
    try{
      await onDeleteEmployee(id);
      showToast("Removed.","warning");
      setDel(null);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to delete employee","error");
    }
  };
  const dNames=["All",...depts.map(d=>d.name)];
  return(
    <div>
      {modal==="add"&&<EmpModal depts={depts} shifts={shifts} onClose={()=>setModal(null)} onSave={addE}/>}
      {modal&&modal!=="add"&&<EmpModal emp={modal} depts={depts} shifts={shifts} onClose={()=>setModal(null)} onSave={f=>editE(modal,f)}/>}
      {del&&<ConfirmModal title="Delete Employee" msg={`Remove <strong>${del.name}</strong>? This cannot be undone.`} onOk={()=>delE(del.id)} onClose={()=>setDel(null)} danger/>}
      <div className="sr">
        <Stat icon="👥" val={emps.length} label="Total" col="pu"/>
        <Stat icon="✅" val={emps.filter(e=>e.status==="Active").length} label="Active" col="gr"/>
        <Stat icon="🏖️" val={emps.filter(e=>e.status==="On Leave").length} label="On Leave" col="or"/>
        <Stat icon="🏢" val={[...new Set(emps.map(e=>e.dept))].length} label="Departments" col="bl"/>
      </div>
      <div className="card">
        <div className="ch">
          <div><div className="ct">Employee Directory</div><div className="cs">{filtered.length} of {emps.length}</div></div>
          <div className="bg">
            <div className="srch"><span style={{color:"var(--tx2)",fontSize:14}}>🔍</span><input placeholder="Search…" value={search} onChange={e=>setSrch(e.target.value)}/></div>
            <select className="fs" value={df} onChange={e=>setDf(e.target.value)}>
              {dNames.map(d=><option key={d}>{d}</option>)}
            </select>
            <select className="fs" value={sf} onChange={e=>setSf(e.target.value)}>
              {["All","Active","On Leave","Inactive"].map(s=><option key={s}>{s}</option>)}
            </select>
            <button className="btn bp" onClick={()=>setModal("add")}>+ Add Employee</button>
          </div>
        </div>
        <div className="tw">{filtered.length===0?(
          <div className="es2"><div style={{fontSize:48,marginBottom:16,opacity:.4}}>👥</div><div style={{fontWeight:600,fontSize:15,color:"var(--tx)",marginBottom:6}}>No employees found</div></div>
        ):(
          <table className="dt">
            <thead><tr><th>Employee</th><th>Department</th><th>Role</th><th>Shift</th><th>Access</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>{filtered.map(e=>(
              <tr key={e.id} onClick={()=>setModal(e)}>
                <td><div className="ec"><div className={`av ${e.av}`}>{e.ini}</div><div><div className="en">{e.name}</div><div className="es">{e.id}</div></div></div></td>
                <td style={{color:"var(--tx2)"}}>{e.dept}</td>
                <td>{e.role}</td>
                <td><span className="tg" style={{fontSize:11}}>{e.shift}</span></td>
                <td><span className={`bx ${e.access==="Level 5"||e.access==="Level 4"?"hi":"info"}`}>{e.access}</span></td>
                <td><span className={`bx dot ${e.status==="Active"?"active":e.status==="On Leave"?"leave":"inactive"}`}>{e.status}</span></td>
                <td style={{fontFamily:"var(--mo)",fontSize:11,color:"var(--tx2)"}}>{e.join}</td>
                <td onClick={ev=>ev.stopPropagation()}>
                  <div className="bg"><button className="btn bo bsm bi" onClick={()=>setModal(e)}>✏️</button><button className="btn bd2 bsm bi" onClick={()=>setDel(e)}>🗑️</button></div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        )}</div>
      </div>
    </div>
  );
}

function AttendancePage({emps,att,showToast,onBiometricPunch,globalSearch}){
  const [sel,setSel]=useState(null);
  const [filt,setFilt]=useState("All");
  const [punches,setPunches]=useState([]);
  const [slotFilter,setSlotFilter]=useState("All");
  const [slotSearch,setSlotSearch]=useState("");
  const [shiftStart,setShiftStart]=useState("09:00");
  const [targetHours,setTargetHours]=useState(8);
  const [selectedEmpId,setSelectedEmpId]=useState("");
  const [reviewed,setReviewed]=useState({});
  const [timeslotOverview,setTimeslotOverview]=useState(null);

  useEffect(()=>{setSlotSearch(globalSearch || "");},[globalSearch]);

  const filtered=att.filter(a=>filt==="All"||a.status===filt);

  const parseHmToMin=(txt)=>{
    if(!txt || txt==="—") return null;
    const m=String(txt).match(/(\d+)h\s(\d+)m/);
    return m ? (Number(m[1]) * 60 + Number(m[2])) : null;
  };

  const livePunchByEmp = punches.reduce((acc,p)=>{
    if(!acc[p.empId]) acc[p.empId]=p;
    return acc;
  },{});

  const slotRows = emps.map((e)=>{
    const rec = att.find((a)=>a.empId===e.id) || { empId:e.id, name:e.name, checkIn:null, checkOut:null, breaks:[], status:e.status==="On Leave"?"On Leave":"Absent", method:"—" };
    const c=calcW(rec.checkIn,rec.checkOut,rec.breaks || []);
    const netMin=parseHmToMin(c.n);
    const targetMin=Math.max(1,Number(targetHours) || 8)*60;
    const deltaMin=netMin===null?null:netMin-targetMin;
    const lateMin=rec.checkIn?Math.max(0,pt(rec.checkIn)-pt(shiftStart)):0;
    const lastScan=livePunchByEmp[e.id] || null;
    const isLate=lateMin>0;
    const isOvertime=deltaMin!==null && deltaMin>30;
    const isUndertime=deltaMin!==null && deltaMin<-30 && rec.status==="Present";
    return {
      ...rec,
      emp:e,
      net:c.n,
      breakTime:c.b,
      netMin,
      deltaMin,
      lateMin,
      lastScan,
      isLate,
      isOvertime,
      isUndertime,
    };
  });

  const slotFiltered = slotRows.filter((r)=>{
    const q=slotSearch.trim().toLowerCase();
    const textMatch=!q || r.name.toLowerCase().includes(q) || r.empId.toLowerCase().includes(q) || r.emp.dept.toLowerCase().includes(q);
    if(!textMatch) return false;
    if(slotFilter==="All") return true;
    if(slotFilter==="Late") return r.isLate;
    if(slotFilter==="Overtime") return r.isOvertime;
    if(slotFilter==="Undertime") return r.isUndertime;
    return r.status===slotFilter;
  });

  const totalNetMin=slotRows.reduce((a,r)=>a+(r.netMin||0),0);
  const presentCount=slotRows.filter((r)=>r.status==="Present").length;
  const avgNetMin=presentCount?Math.round(totalNetMin/presentCount):0;
  const overtimeCount=slotRows.filter((r)=>r.isOvertime).length;
  const lateCount=slotRows.filter((r)=>r.isLate).length;
  const selectedSlot=slotRows.find((r)=>r.empId===selectedEmpId) || null;

  const handlePunch=async(p)=>{
    setPunches(x=>[{...p,id:Date.now()},...x.slice(0,9)]);
    setSelectedEmpId(p.empId);
    try{
      await onBiometricPunch(p);
      showToast(`${p.mode} — ${p.emp}`);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to sync attendance","error");
    }
  };
  const donut=[
    {l:"Present",v:att.filter(a=>a.status==="Present").length,col:"var(--pr)"},
    {l:"Absent",v:att.filter(a=>a.status==="Absent").length,col:"#f87171"},
    {l:"On Leave",v:att.filter(a=>a.status==="On Leave").length,col:"#f59e0b"},
  ];

  useEffect(()=>{
    if(!selectedEmpId && slotRows.length){
      setSelectedEmpId(slotRows[0].empId);
    }
  },[selectedEmpId,slotRows]);

  useEffect(()=>{
    let mounted=true;
    const loadOverview=async()=>{
      try{
        const res=await dashboardService.getTimeslotOverview({ shiftStart, targetHours });
        if(mounted){
          setTimeslotOverview(res.data?.data || null);
        }
      }catch{
        if(mounted){
          setTimeslotOverview(null);
        }
      }
    };
    loadOverview();
    return ()=>{mounted=false;};
  },[shiftStart,targetHours,att]);

  useEffect(()=>{
    if(!sel) return;
    const updated=att.find((a)=>a.empId===sel.empId);
    if(updated) setSel(updated);
  },[att,sel]);

  return(
    <div>
      {sel&&(
        <div className="mb" onClick={e=>e.target===e.currentTarget&&setSel(null)}>
          <div className="mo">
            <div className="moh"><div><div className="mot">⏱ Time Breakdown</div><div style={{fontSize:12,color:"var(--tx2)",marginTop:2}}>{sel.name}</div></div><button className="moc" onClick={()=>setSel(null)}>×</button></div>
            <div className="mob">
              {(()=>{const c=calcW(sel.checkIn,sel.checkOut,sel.breaks);
              return(<div>
                <div style={{background:"var(--sf2)",borderRadius:"var(--rs)",padding:"14px 16px",marginBottom:14}}>
                  {[["Check In",sel.checkIn||"—",false],["Check Out",sel.checkOut||"Still active",false],["Gross",c.g,false],["Break",c.b,false],["Net Work Hours",c.n,true]].map(([k,v,hl])=>(
                    <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid var(--bd)"}}>
                      <span style={{fontSize:13,color:"var(--tx2)"}}>{k}</span>
                      <span style={{fontSize:13,fontWeight:600,fontFamily:"var(--mo)",color:hl?"var(--pr)":"var(--tx)"}}>{v}</span>
                    </div>
                  ))}
                </div>
                {sel.breaks.length>0&&sel.breaks.map((b,i)=>(
                  <div key={i} style={{padding:"8px 12px",background:"var(--wnb)",borderRadius:"var(--rx)",marginBottom:6,fontSize:13}}>☕ Break {i+1}: {b.s} → {b.e||"Ongoing"}</div>
                ))}
              </div>);})()}
            </div>
            <div className="mof"><button className="btn bp" onClick={()=>setSel(null)}>Close</button></div>
          </div>
        </div>
      )}
      <div className="sr">
        <Stat icon="📅" val={new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short"})} label="Today" col="pu"/>
        <Stat icon="✅" val={att.filter(a=>a.status==="Present").length} label="Present" col="gr"/>
        <Stat icon="⏱️" val={fm(totalNetMin)} label="Team Net Hours" col="bl"/>
        <Stat icon="📈" val={fm(avgNetMin)} label="Avg/Productive" col="or"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:16,marginBottom:24}}>
        <div className="card">
          <div className="ch"><div className="ct">Attendance Log</div>
            <select className="fs" value={filt} onChange={e=>setFilt(e.target.value)}>
              {["All","Present","Absent","On Leave"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="tw"><table className="dt">
            <thead><tr><th>Employee</th><th>In</th><th>Out</th><th>Break</th><th>Net</th><th>Status</th></tr></thead>
            <tbody>{filtered.map(a=>{
              const c=calcW(a.checkIn,a.checkOut,a.breaks);
              const e=emps.find(x=>x.id===a.empId);
              return(<tr key={a.empId} onClick={()=>setSel(a)}>
                <td><div className="ec"><div className={`av ${e?.av||"av0"}`}>{ini(a.name)}</div><div><div className="en">{a.name}</div><div className="es">{a.method}</div></div></div></td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--ok)"}}>{a.checkIn||"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--tx2)"}}>{a.checkOut||(a.checkIn?"●":"—")}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:11,color:"var(--wn)"}}>{c.b!=="0h 0m"?c.b:"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:600,color:"var(--pr)"}}>{c.n}</td>
                <td><span className={`bx dot ${a.status==="Present"?"present":a.status==="Absent"?"absent":"leave"}`}>{a.status}</span></td>
              </tr>);
            })}</tbody>
          </table></div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <div className="card"><div className="ch"><div className="ct">Biometric Terminal</div></div><div className="cb"><Bio emps={emps} onPunch={handlePunch}/></div></div>
          <div className="card"><div className="ch"><div className="ct">Distribution</div></div><div className="cb"><DonutChart data={donut}/></div></div>
          <div className="card"><div className="ch"><div className="ct">Lead Alerts</div></div><div className="cb" style={{display:"grid",gap:10}}>
            <div style={{padding:"10px 12px",borderRadius:12,background:"var(--infb)",display:"flex",justifyContent:"space-between",fontSize:13}}><span>Late Arrivals</span><strong>{timeslotOverview?.late ?? lateCount}</strong></div>
            <div style={{padding:"10px 12px",borderRadius:12,background:"var(--wnb)",display:"flex",justifyContent:"space-between",fontSize:13}}><span>Overtime Staff</span><strong>{timeslotOverview?.overtime ?? overtimeCount}</strong></div>
            <div style={{padding:"10px 12px",borderRadius:12,background:"var(--okb)",display:"flex",justifyContent:"space-between",fontSize:13}}><span>Reviewed Today</span><strong>{Object.keys(reviewed).filter((k)=>reviewed[k]).length}</strong></div>
            <div style={{padding:"10px 12px",borderRadius:12,background:"#f8fafc",display:"flex",justifyContent:"space-between",fontSize:13}}><span>Avg Net Hours</span><strong>{timeslotOverview?.avgNetHours ?? fm(avgNetMin)}</strong></div>
          </div></div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1.45fr .95fr",gap:16,marginBottom:24}}>
        <div className="card">
          <div className="ch">
            <div><div className="ct">Team Time Slot Board</div><div className="cs">Card scans update each employee row automatically</div></div>
            <div className="bg">
              <div className="srch"><span style={{color:"var(--tx2)",fontSize:14}}>🔎</span><input placeholder="Search employee/dept" value={slotSearch} onChange={e=>setSlotSearch(e.target.value)}/></div>
              <select className="fs" value={slotFilter} onChange={e=>setSlotFilter(e.target.value)}>
                {["All","Present","Absent","On Leave","Late","Overtime","Undertime"].map((x)=><option key={x}>{x}</option>)}
              </select>
            </div>
          </div>
          <div style={{display:"flex",gap:8,padding:"0 20px 12px",flexWrap:"wrap"}}>
            <label style={{fontSize:12,color:"var(--tx2)",display:"flex",alignItems:"center",gap:6}}>Shift Start
              <input className="fc" type="time" value={shiftStart} onChange={e=>setShiftStart(e.target.value)} style={{width:130,padding:"7px 8px"}}/>
            </label>
            <label style={{fontSize:12,color:"var(--tx2)",display:"flex",alignItems:"center",gap:6}}>Target Hours
              <input className="fc" type="number" min="1" max="14" value={targetHours} onChange={e=>setTargetHours(e.target.value)} style={{width:100,padding:"7px 8px"}}/>
            </label>
          </div>
          <div className="tw"><table className="dt">
            <thead><tr><th>Employee</th><th>In</th><th>Out</th><th>Last Scan</th><th>Net</th><th>Delta</th><th>Flags</th><th>Review</th></tr></thead>
            <tbody>{slotFiltered.map((r)=>{
              const deltaText=r.deltaMin===null?"—":`${r.deltaMin>0?"+":""}${fm(Math.abs(r.deltaMin))}`;
              const deltaColor=r.deltaMin===null?"var(--tx2)":r.deltaMin>30?"var(--ok)":r.deltaMin<-30?"var(--er)":"var(--tx)";
              return(<tr key={r.empId} onClick={()=>setSelectedEmpId(r.empId)} style={{background:selectedEmpId===r.empId?"#f8fbff":"transparent"}}>
                <td><div className="ec"><div className={`av ${r.emp?.av||"av0"}`}>{ini(r.name)}</div><div><div className="en">{r.name}</div><div className="es">{r.empId} · {r.emp?.dept || "—"}</div></div></div></td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--ok)"}}>{r.checkIn||"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--tx2)"}}>{r.checkOut||(r.checkIn?"●":"—")}</td>
                <td style={{fontSize:12,color:"var(--tx2)",fontFamily:"var(--mo)"}}>{r.lastScan?`${r.lastScan.mode} ${r.lastScan.time}`:"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:700,color:"var(--pr)"}}>{r.net}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:700,color:deltaColor}}>{deltaText}</td>
                <td><div className="bg" style={{gap:4}}>
                  {r.isLate&&<span className="bx warning">Late {r.lateMin}m</span>}
                  {r.isOvertime&&<span className="bx granted">OT</span>}
                  {r.isUndertime&&<span className="bx denied">Short</span>}
                  {!r.isLate&&!r.isOvertime&&!r.isUndertime&&<span className="bx info">Normal</span>}
                </div></td>
                <td onClick={(ev)=>ev.stopPropagation()}>
                  <button className={`btn bsm ${reviewed[r.empId]?"bp":"bo"}`} onClick={()=>setReviewed((p)=>({...p,[r.empId]:!p[r.empId]}))}>{reviewed[r.empId]?"Reviewed":"Mark"}</button>
                </td>
              </tr>);
            })}</tbody>
          </table></div>
        </div>

        <div className="card">
          <div className="ch"><div className="ct">Employee Live Section</div></div>
          <div className="cb">
            {!selectedSlot && <div style={{color:"var(--tx2)",fontSize:13}}>Select an employee from Time Slot Board.</div>}
            {selectedSlot && <div style={{display:"grid",gap:10}}>
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:"var(--sf2)",borderRadius:12}}>
                <div className={`av ${selectedSlot.emp?.av||"av0"}`} style={{width:36,height:36,fontSize:11}}>{ini(selectedSlot.name)}</div>
                <div><div style={{fontWeight:700,fontSize:14}}>{selectedSlot.name}</div><div style={{fontSize:11,color:"var(--tx2)"}}>{selectedSlot.empId} · {selectedSlot.emp?.role || "Employee"}</div></div>
              </div>
              <div style={{background:"var(--sf2)",borderRadius:12,padding:"10px 12px"}}>
                {[ ["Check In",selectedSlot.checkIn || "—"], ["Check Out",selectedSlot.checkOut || "—"], ["Break",selectedSlot.breakTime], ["Net Hours",selectedSlot.net], ["Status",selectedSlot.status] ].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid var(--bd)",fontSize:12}}><span style={{color:"var(--tx2)"}}>{k}</span><strong style={{fontFamily:"var(--mo)",color:k==="Net Hours"?"var(--pr)":"var(--tx)"}}>{v}</strong></div>
                ))}
              </div>
              <div style={{padding:"10px 12px",background:selectedSlot.lastScan?"var(--okb)":"var(--infb)",borderRadius:12,border:`1px solid ${selectedSlot.lastScan?"#86efac":"#bfdbfe"}`}}>
                <div style={{fontSize:11,color:"var(--tx2)",marginBottom:4,textTransform:"uppercase",fontWeight:700,letterSpacing:".05em"}}>Last Scan Event</div>
                <div style={{fontSize:13,fontWeight:700,color:"var(--tx)"}}>{selectedSlot.lastScan ? `${selectedSlot.lastScan.mode} at ${selectedSlot.lastScan.time}` : "No live scan in this session"}</div>
              </div>
              <button className="btn bp" onClick={()=>setSel(att.find((a)=>a.empId===selectedSlot.empId) || selectedSlot)}>Open Time Breakdown</button>
            </div>}
          </div>
        </div>
      </div>

      {punches.length>0&&(
        <div className="card"><div className="ch"><div className="ct">Session Punch Log</div></div>
          <div className="tw"><table className="dt">
            <thead><tr><th>Employee</th><th>Event</th><th>Time</th></tr></thead>
            <tbody>{punches.map(p=>(
              <tr key={p.id}><td style={{fontWeight:600}}>{p.emp}</td><td><span className={`bx ${p.mode==="Check In"?"present":p.mode==="Check Out"?"absent":"warning"}`}>{p.mode}</span></td><td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--pr)"}}>{p.time}</td></tr>
            ))}</tbody>
          </table></div>
        </div>
      )}
    </div>
  );
}

function AccessPage({logs,setLogs,showToast,onAddLog}){
  const [zone,setZone]=useState(null);
  const [lf,setLf]=useState("All");
  const [showAdd,setShowAdd]=useState(false);
  const [nl,setNl]=useState({emp:"",zone:"Main Entrance",action:"Entry",status:"Granted"});
  const filtered=logs.filter(l=>lf==="All"||l.status===lf);
  const addLog=async()=>{
    if(!nl.emp.trim())return;
    try{
      await onAddLog(nl);
      showToast("Event logged!");
      setShowAdd(false);
      setNl({emp:"",zone:"Main Entrance",action:"Entry",status:"Granted"});
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to log event","error");
    }
  };
  return(
    <div>
      {showAdd&&(
        <div className="mb" onClick={e=>e.target===e.currentTarget&&setShowAdd(false)}>
          <div className="mo">
            <div className="moh"><div className="mot">Log Access Event</div><button className="moc" onClick={()=>setShowAdd(false)}>×</button></div>
            <div className="mob">
              <div style={{display:"grid",gap:14}}>
                <div className="fg"><label className="fl">Person</label><input className="fc" placeholder="Name or Unknown" value={nl.emp} onChange={e=>setNl(p=>({...p,emp:e.target.value}))}/></div>
                <div className="fgr">
                  <div className="fg"><label className="fl">Zone</label>
                    <select className="fc" value={nl.zone} onChange={e=>setNl(p=>({...p,zone:e.target.value}))}>
                      {ZONES.map(z=><option key={z.id}>{z.name}</option>)}
                    </select>
                  </div>
                  <div className="fg"><label className="fl">Status</label>
                    <select className="fc" value={nl.status} onChange={e=>setNl(p=>({...p,status:e.target.value}))}>
                      <option>Granted</option><option>Denied</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="mof"><button className="btn bo" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn bp" onClick={addLog}>Log Event</button></div>
          </div>
        </div>
      )}
      <div className="sr">
        <Stat icon="🔓" val={logs.filter(l=>l.status==="Granted").length} label="Granted" col="gr"/>
        <Stat icon="🚫" val={logs.filter(l=>l.status==="Denied").length}  label="Denied"  col="re"/>
        <Stat icon="📍" val={ZONES.length} label="Zones" col="pu"/>
        <Stat icon="📷" val={ZONES.reduce((a,z)=>a+z.cameras,0)} label="Cameras" col="bl"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
        <div className="card"><div className="ch"><div className="ct">Zone Overview</div></div><div className="cb">
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {ZONES.map(z=>(
              <div key={z.id} className={`zc ${zone===z.id?"sel":""}`} onClick={()=>setZone(zone===z.id?null:z.id)}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <span style={{fontSize:20}}>{z.icon}</span><div style={{fontWeight:600,fontSize:13,flex:1}}>{z.name}</div>
                </div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <span className={`bx ${z.status==="High Security"?"hi":"active"}`}>{z.status}</span>
                  <span style={{fontSize:11,color:"var(--tx2)"}}>📷{z.cameras}</span>
                  <span style={{fontSize:11,color:"var(--tx2)"}}>👤{z.auth}</span>
                </div>
              </div>
            ))}
          </div>
        </div></div>
        <div className="card">
          <div className="ch"><div><div className="ct">Access Events</div></div>
            <div className="bg">
              <select className="fs" value={lf} onChange={e=>setLf(e.target.value)}><option value="All">All</option><option>Granted</option><option>Denied</option></select>
              <button className="btn bp bsm" onClick={()=>setShowAdd(true)}>+ Log</button>
            </div>
          </div>
          <div style={{maxHeight:340,overflowY:"auto"}}>
            {filtered.map(log=>(
              <div key={log.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 20px",borderBottom:"1px solid var(--bd)"}}>
                <div style={{width:32,height:32,borderRadius:9,background:log.status==="Granted"?"var(--okb)":"var(--erb)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>{log.status==="Granted"?"🔓":"🚫"}</div>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>{log.emp}</div><div style={{fontSize:11,color:"var(--tx2)"}}>{log.zone}</div></div>
                <div style={{textAlign:"right"}}><span className={`bx ${log.status==="Granted"?"granted":"denied"}`}>{log.status}</span><div style={{fontSize:10,color:"var(--tx2)",fontFamily:"var(--mo)",marginTop:2}}>{log.time}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DepartmentsPage({depts,setDepts,emps,showToast,onAddDepartment,onUpdateDepartment,onDeleteDepartment}){
  const [modal,setModal]=useState(null);
  const [del,setDel]=useState(null);
  const [view,setView]=useState(null);
  const [search,setSrch]=useState("");
  const filtered=depts.filter(d=>d.name.toLowerCase().includes(search.toLowerCase()));
  const addD=async(f)=>{
    try{
      await onAddDepartment(f);
      showToast(`${f.name} created!`);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to create department","error");
    }
  };
  const editD=async(orig,f)=>{
    try{
      await onUpdateDepartment(orig.id,f);
      showToast("Updated!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to update department","error");
    }
  };
  const delD=async(id)=>{
    try{
      await onDeleteDepartment(id);
      showToast("Removed.","warning");
      setDel(null);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to delete department","error");
    }
  };
  const cnt=d=>emps.filter(e=>e.dept===d.name).length;
  return(
    <div>
      {modal==="add"&&<DeptModal emps={emps} onClose={()=>setModal(null)} onSave={addD}/>}
      {modal&&modal!=="add"&&<DeptModal dept={modal} emps={emps} onClose={()=>setModal(null)} onSave={f=>editD(modal,f)}/>}
      {del&&<ConfirmModal title="Delete Department" msg={`Delete <strong>${del.name}</strong>? Employees will be unlinked.`} onOk={()=>delD(del.id)} onClose={()=>setDel(null)} danger/>}
      {view&&(
        <div className="mb" onClick={e=>e.target===e.currentTarget&&setView(null)}>
          <div className="mo" style={{maxWidth:520}}>
            <div className="moh">
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:40,height:40,borderRadius:10,background:DC[view.color].bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🏢</div>
                <div><div className="mot">{view.name}</div><div style={{fontSize:12,color:"var(--tx2)"}}>{view.desc}</div></div>
              </div>
              <button className="moc" onClick={()=>setView(null)}>×</button>
            </div>
            <div className="mob">
              <div style={{background:"var(--sf2)",borderRadius:"var(--rs)",padding:"14px 16px",marginBottom:16}}>
                {[["Location",view.loc||"—"],["Head",view.head||"Not assigned"],["Employees",cnt(view)],["Status",view.status]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid var(--bd)"}}>
                    <span style={{fontSize:13,color:"var(--tx2)"}}>{k}</span><span style={{fontSize:13,fontWeight:600,color:"var(--tx)"}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{fontSize:12,fontWeight:700,color:"var(--tx2)",marginBottom:8,textTransform:"uppercase",letterSpacing:".06em"}}>Employees ({cnt(view)})</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {emps.filter(e=>e.dept===view.name).map(e=>(
                  <div key={e.id} style={{display:"flex",alignItems:"center",gap:6,background:"var(--sf2)",borderRadius:"var(--rx)",padding:"5px 10px",fontSize:12}}>
                    <div style={{width:22,height:22,borderRadius:6,background:DC[view.color].bg,color:DC[view.color].tx,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700}}>{e.ini}</div>
                    <span style={{fontWeight:600}}>{e.name}</span>
                  </div>
                ))}
                {cnt(view)===0&&<div style={{fontSize:13,color:"var(--tx2)"}}>No employees assigned.</div>}
              </div>
            </div>
            <div className="mof"><button className="btn bo" onClick={()=>setView(null)}>Close</button><button className="btn bp" onClick={()=>{setModal(view);setView(null);}}>Edit</button></div>
          </div>
        </div>
      )}
      <div className="sr">
        <Stat icon="🏢" val={depts.length} label="Total Departments" col="pu"/>
        <Stat icon="✅" val={depts.filter(d=>d.status==="Active").length} label="Active" col="gr"/>
        <Stat icon="👥" val={emps.length} label="Total Employees" col="bl"/>
        <Stat icon="📍" val={[...new Set(depts.map(d=>d.loc).filter(Boolean))].length} label="Locations" col="or"/>
      </div>
      {/* DEPT CARDS */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16,marginBottom:24}}>
        {filtered.map(d=>{
          const c=DC[d.color];const n=cnt(d);
          return(
            <div key={d.id} className="card dcard" onClick={()=>setView(d)}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow="var(--shm)";e.currentTarget.style.transform="translateY(-2px)";}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="";e.currentTarget.style.transform="";}}
            >
              <div style={{padding:"16px 20px 12px",borderBottom:"1px solid var(--bd)",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:44,height:44,borderRadius:12,background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🏢</div>
                  <div><div style={{fontWeight:700,fontSize:15}}>{d.name}</div><div style={{fontSize:12,color:"var(--tx2)",marginTop:2}}>{d.desc||"No description"}</div></div>
                </div>
                <span className={`bx ${d.status==="Active"?"active":"inactive"}`}>{d.status}</span>
              </div>
              <div style={{padding:"14px 20px"}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
                  {[["Head",d.head||"—"],["Location",d.loc||"—"]].map(([k,v])=>(
                    <div key={k}><div style={{fontSize:11,color:"var(--tx3)",fontWeight:600,textTransform:"uppercase",letterSpacing:".05em",marginBottom:3}}>{k}</div><div style={{fontSize:13,fontWeight:600}}>{v}</div></div>
                  ))}
                </div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{display:"flex"}}>
                      {emps.filter(e=>e.dept===d.name).slice(0,4).map((e,i)=>(
                        <div key={e.id} style={{width:26,height:26,borderRadius:8,background:c.bg,color:c.tx,border:"2px solid #fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,marginLeft:i>0?-6:0,position:"relative",zIndex:4-i}}>{e.ini}</div>
                      ))}
                      {n>4&&<div style={{width:26,height:26,borderRadius:8,background:"var(--sf2)",border:"2px solid #fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:"var(--tx2)",marginLeft:-6}}>+{n-4}</div>}
                    </div>
                    <span style={{fontSize:12,color:"var(--tx2)",marginLeft:4}}>{n} employee{n!==1?"s":""}</span>
                  </div>
                  <div className="bg" onClick={ev=>ev.stopPropagation()}>
                    <button className="btn bo bsm bi" onClick={()=>setModal(d)}>✏️</button>
                    <button className="btn bd2 bsm bi" onClick={()=>setDel(d)}>🗑️</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="card add-card" onClick={()=>setModal("add")}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--pr)";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bd2)";}}
        >
          <div style={{textAlign:"center",color:"var(--tx2)"}}>
            <div style={{fontSize:36,marginBottom:8}}>+</div>
            <div style={{fontWeight:600,fontSize:14}}>Add Department</div>
          </div>
        </div>
      </div>
      {/* TABLE */}
      <div className="card">
        <div className="ch">
          <div><div className="ct">All Departments</div><div className="cs">{filtered.length} departments</div></div>
          <div className="bg">
            <div className="srch"><span style={{color:"var(--tx2)",fontSize:14}}>🔍</span><input placeholder="Search…" value={search} onChange={e=>setSrch(e.target.value)}/></div>
            <button className="btn bp" onClick={()=>setModal("add")}>+ Add</button>
          </div>
        </div>
        <div className="tw"><table className="dt">
          <thead><tr><th>Department</th><th>Head</th><th>Location</th><th>Employees</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(d=>{
            const c=DC[d.color];const n=cnt(d);
            return(<tr key={d.id} onClick={()=>setView(d)}>
              <td><div className="ec"><div style={{width:32,height:32,borderRadius:9,background:c.bg,color:c.tx,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>🏢</div><div><div className="en">{d.name}</div><div className="es">{d.desc||"—"}</div></div></div></td>
              <td style={{fontWeight:500}}>{d.head||<span style={{color:"var(--tx3)"}}>Not assigned</span>}</td>
              <td style={{color:"var(--tx2)"}}>{d.loc||"—"}</td>
              <td><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontFamily:"var(--mo)",fontSize:13,fontWeight:700,color:c.tx}}>{n}</span><div className="pb" style={{width:60,height:5}}><div className="pf" style={{width:`${Math.min(n/8*100,100)}%`,background:c.tx}}/></div></div></td>
              <td><span className={`bx dot ${d.status==="Active"?"active":"inactive"}`}>{d.status}</span></td>
              <td onClick={ev=>ev.stopPropagation()}><div className="bg"><button className="btn bo bsm bi" onClick={()=>setModal(d)}>✏️</button><button className="btn bd2 bsm bi" onClick={()=>setDel(d)}>🗑️</button></div></td>
            </tr>);
          })}</tbody>
        </table></div>
      </div>
    </div>
  );
}

function ShiftsPage({shifts,setShifts,emps,showToast,onAddShift,onUpdateShift,onDeleteShift}){
  const [modal,setModal]=useState(null);
  const [del,setDel]=useState(null);
  const [view,setView]=useState(null);
  const [search,setSrch]=useState("");
  const filtered=shifts.filter(s=>s.name.toLowerCase().includes(search.toLowerCase()));
  const addS=async(f)=>{
    try{
      await onAddShift(f);
      showToast(`${f.name} created!`);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to create shift","error");
    }
  };
  const editS=async(orig,f)=>{
    try{
      await onUpdateShift(orig.id,f);
      showToast("Updated!");
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to update shift","error");
    }
  };
  const delS=async(id)=>{
    try{
      await onDeleteShift(id);
      showToast("Removed.","warning");
      setDel(null);
    }catch(e){
      showToast(e?.response?.data?.message || "Failed to delete shift","error");
    }
  };
  const cnt=s=>emps.filter(e=>e.shift===s.name).length;
  return(
    <div>
      {modal==="add"&&<ShiftModal onClose={()=>setModal(null)} onSave={addS}/>}
      {modal&&modal!=="add"&&<ShiftModal shift={modal} onClose={()=>setModal(null)} onSave={f=>editS(modal,f)}/>}
      {del&&<ConfirmModal title="Delete Shift" msg={`Delete <strong>${del.name}</strong>? Employees won't be auto-unassigned.`} onOk={()=>delS(del.id)} onClose={()=>setDel(null)} danger/>}
      {view&&(
        <div className="mb" onClick={e=>e.target===e.currentTarget&&setView(null)}>
          <div className="mo" style={{maxWidth:520}}>
            <div className="moh">
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:40,height:40,borderRadius:10,background:SC[view.color].bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>🕐</div>
                <div><div className="mot">{view.name}</div><div style={{fontSize:12,color:"var(--tx2)"}}>{view.desc}</div></div>
              </div>
              <button className="moc" onClick={()=>setView(null)}>×</button>
            </div>
            <div className="mob">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:16}}>
                {[["Start",view.start],["End",view.end],["Duration",shiftDur(view.start,view.end)],["Net Work",shiftNet(view.start,view.end,view.brk)],["Break",`${view.brk}m`],["Grace",`${view.grace}m`]].map(([k,v])=>(
                  <div key={k} style={{background:"var(--sf2)",borderRadius:"var(--rs)",padding:"10px 12px"}}>
                    <div style={{fontSize:10,color:"var(--tx3)",fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",marginBottom:3}}>{k}</div>
                    <div style={{fontSize:15,fontWeight:800,color:"var(--tx)",fontFamily:"var(--mo)"}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{marginBottom:14}}>
                <div style={{fontSize:12,fontWeight:700,color:"var(--tx2)",marginBottom:8,textTransform:"uppercase",letterSpacing:".06em"}}>Working Days</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {ALL_DAYS.map(d=>(
                    <span key={d} style={{padding:"4px 10px",borderRadius:"var(--rx)",fontSize:12,fontWeight:600,background:view.days.includes(d)?"var(--pr)":"var(--sf2)",color:view.days.includes(d)?"#fff":"var(--tx2)"}}>{d}</span>
                  ))}
                </div>
              </div>
              <div style={{fontSize:12,fontWeight:700,color:"var(--tx2)",marginBottom:8,textTransform:"uppercase",letterSpacing:".06em"}}>Employees ({cnt(view)})</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {emps.filter(e=>e.shift===view.name).map(e=>(
                  <div key={e.id} style={{display:"flex",alignItems:"center",gap:6,background:"var(--sf2)",borderRadius:"var(--rx)",padding:"5px 10px",fontSize:12}}>
                    <div style={{width:22,height:22,borderRadius:6,background:SC[view.color].bg,color:SC[view.color].tx,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700}}>{e.ini}</div>
                    <span style={{fontWeight:600}}>{e.name}</span><span style={{fontSize:11,color:"var(--tx2)"}}>{e.dept}</span>
                  </div>
                ))}
                {cnt(view)===0&&<div style={{fontSize:13,color:"var(--tx2)"}}>No employees assigned.</div>}
              </div>
            </div>
            <div className="mof"><button className="btn bo" onClick={()=>setView(null)}>Close</button><button className="btn bp" onClick={()=>{setModal(view);setView(null);}}>Edit</button></div>
          </div>
        </div>
      )}
      <div className="sr">
        <Stat icon="🕐" val={shifts.length} label="Total Shifts" col="pu"/>
        <Stat icon="✅" val={shifts.filter(s=>s.status==="Active").length} label="Active" col="gr"/>
        <Stat icon="👥" val={emps.length} label="Employees" col="bl"/>
        <Stat icon="⏱️" val={shifts.length?shiftNet(shifts[0].start,shifts[0].end,shifts[0].brk):"—"} label="Avg Net Hours" col="or"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16,marginBottom:24}}>
        {filtered.map(s=>{
          const c=SC[s.color];const n=cnt(s);
          return(
            <div key={s.id} className="card dcard" style={{overflow:"hidden"}} onClick={()=>setView(s)}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow="var(--shm)";e.currentTarget.style.transform="translateY(-2px)";}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="";e.currentTarget.style.transform="";}}
            >
              <div style={{height:5,background:c.tx,borderRadius:"12px 12px 0 0"}}/>
              <div style={{padding:"14px 20px 12px",borderBottom:"1px solid var(--bd)",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:44,height:44,borderRadius:12,background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🕐</div>
                  <div><div style={{fontWeight:700,fontSize:15}}>{s.name}</div><div style={{fontSize:12,color:"var(--tx2)",marginTop:2,fontFamily:"var(--mo)"}}>{s.start} — {s.end}</div></div>
                </div>
                <span className={`bx ${s.status==="Active"?"active":"inactive"}`}>{s.status}</span>
              </div>
              <div style={{padding:"14px 20px"}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:14}}>
                  {[["Duration",shiftDur(s.start,s.end)],["Net",shiftNet(s.start,s.end,s.brk)],["Break",`${s.brk}m`]].map(([k,v])=>(
                    <div key={k} style={{background:"var(--sf2)",borderRadius:"var(--rx)",padding:"8px 10px"}}>
                      <div style={{fontSize:9,color:"var(--tx3)",fontWeight:700,textTransform:"uppercase",letterSpacing:".05em"}}>{k}</div>
                      <div style={{fontSize:13,fontWeight:800,color:"var(--tx)",fontFamily:"var(--mo)",marginTop:2}}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:4,marginBottom:12,flexWrap:"wrap"}}>
                  {ALL_DAYS.map(d=>(
                    <span key={d} style={{padding:"2px 6px",borderRadius:4,fontSize:10,fontWeight:600,background:s.days.includes(d)?c.bg:"var(--sf2)",color:s.days.includes(d)?c.tx:"var(--tx3)"}}>{d}</span>
                  ))}
                </div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <span style={{fontSize:12,color:"var(--tx2)"}}>{n} employee{n!==1?"s":""}</span>
                  <div className="bg" onClick={ev=>ev.stopPropagation()}>
                    <button className="btn bo bsm bi" onClick={()=>setModal(s)}>✏️</button>
                    <button className="btn bd2 bsm bi" onClick={()=>setDel(s)}>🗑️</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="card add-card" onClick={()=>setModal("add")}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--pr)";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bd2)";}}
          style={{minHeight:200}}
        >
          <div style={{textAlign:"center",color:"var(--tx2)"}}>
            <div style={{fontSize:36,marginBottom:8}}>+</div>
            <div style={{fontWeight:600,fontSize:14}}>Add New Shift</div>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="ch">
          <div><div className="ct">All Shifts</div><div className="cs">{filtered.length} configured</div></div>
          <div className="bg">
            <div className="srch"><span style={{color:"var(--tx2)",fontSize:14}}>🔍</span><input placeholder="Search shifts…" value={search} onChange={e=>setSrch(e.target.value)}/></div>
            <button className="btn bp" onClick={()=>setModal("add")}>+ Add Shift</button>
          </div>
        </div>
        <div className="tw"><table className="dt">
          <thead><tr><th>Shift</th><th>Timing</th><th>Duration</th><th>Net</th><th>Break</th><th>Grace</th><th>Days</th><th>Emp.</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(s=>{
            const c=SC[s.color];const n=cnt(s);
            return(<tr key={s.id} onClick={()=>setView(s)}>
              <td><div className="ec"><div style={{width:32,height:32,borderRadius:9,background:c.bg,color:c.tx,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>🕐</div><div><div className="en">{s.name}</div><div className="es">{s.desc||"—"}</div></div></div></td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--pr)"}}>{s.start}–{s.end}</td>
              <td style={{fontFamily:"var(--mo)",fontSize:12}}>{shiftDur(s.start,s.end)}</td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:700,color:c.tx}}>{shiftNet(s.start,s.end,s.brk)}</td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--wn)"}}>{s.brk}m</td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--tx2)"}}>{s.grace}m</td>
              <td><div style={{display:"flex",gap:3,flexWrap:"wrap"}}>{ALL_DAYS.map(d=><span key={d} style={{padding:"1px 5px",borderRadius:3,fontSize:10,fontWeight:600,background:s.days.includes(d)?c.bg:"transparent",color:s.days.includes(d)?c.tx:"var(--tx3)"}}>{d}</span>)}</div></td>
              <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:700}}>{n}</td>
              <td><span className={`bx dot ${s.status==="Active"?"active":"inactive"}`}>{s.status}</span></td>
              <td onClick={ev=>ev.stopPropagation()}><div className="bg"><button className="btn bo bsm bi" onClick={()=>setModal(s)}>✏️</button><button className="btn bd2 bsm bi" onClick={()=>setDel(s)}>🗑️</button></div></td>
            </tr>);
          })}</tbody>
        </table></div>
      </div>
    </div>
  );
}

function ReportsPage({emps,att,showToast}){
  const [tab,setTab]=useState("dept");
  const deptStats=INIT_DEPTS.map(d=>{
    const de=emps.filter(e=>e.dept===d.name);
    const p=att.filter(a=>de.some(e=>e.id===a.empId)&&a.status==="Present").length;
    return{dept:d.name,total:de.length,p,rate:de.length?Math.round(p/de.length*100):0};
  });
  return(
    <div>
      <div className="sr">
        <Stat icon="📊" val="93%" label="Monthly Rate" trend="↑2% vs last month" tt="up" col="pu"/>
        <Stat icon="⏰" val="7.8h" label="Avg Work Hours" col="gr"/>
        <Stat icon="☕" val="32m" label="Avg Break" col="or"/>
        <Stat icon="📋" val="12" label="Reports" col="bl"/>
      </div>
      <div className="tabs">
        {[["dept","By Department"],["individual","Individual Hours"],["shift","Shift Coverage"]].map(([id,l])=>(
          <div key={id} className={`tab ${tab===id?"act":""}`} onClick={()=>setTab(id)}>{l}</div>
        ))}
      </div>
      {tab==="dept"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div className="card"><div className="ch"><div className="ct">Department Attendance</div><button className="btn bo bsm" onClick={()=>showToast("Export initiated!","warning")}>⬇ Export</button></div>
            <div className="cb">{deptStats.map(d=>(
              <div key={d.dept} style={{marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <span style={{fontSize:13,fontWeight:600}}>{d.dept}</span>
                  <span style={{fontSize:12,fontFamily:"var(--mo)",color:"var(--pr)"}}>{d.p}/{d.total} ({d.rate}%)</span>
                </div>
                <div className="pb"><div className="pf" style={{width:`${d.rate}%`,background:d.rate>80?"var(--ok)":d.rate>50?"var(--wn)":"var(--er)"}}/></div>
              </div>
            ))}</div>
          </div>
          <div className="card"><div className="ch"><div className="ct">Weekly Trend</div></div><div className="cb"><WeekChart data={WEEKLY}/></div></div>
        </div>
      )}
      {tab==="individual"&&(
        <div className="card"><div className="ch"><div className="ct">Individual Work Hours — Today</div><button className="btn bo bsm" onClick={()=>showToast("Export initiated!","warning")}>⬇ Export CSV</button></div>
          <div className="tw"><table className="dt">
            <thead><tr><th>Employee</th><th>Dept</th><th>In</th><th>Out</th><th>Gross</th><th>Break</th><th>Net</th><th>Status</th></tr></thead>
            <tbody>{att.map(a=>{
              const c=calcW(a.checkIn,a.checkOut,a.breaks);const e=emps.find(x=>x.id===a.empId);
              return(<tr key={a.empId}>
                <td><div className="ec"><div className={`av ${e?.av||"av0"}`}>{ini(a.name)}</div><div className="en">{a.name}</div></div></td>
                <td style={{color:"var(--tx2)",fontSize:12}}>{e?.dept}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--ok)"}}>{a.checkIn||"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--tx2)"}}>{a.checkOut||"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12}}>{c.g}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--wn)"}}>{c.b!=="0h 0m"?c.b:"—"}</td>
                <td style={{fontFamily:"var(--mo)",fontSize:12,fontWeight:700,color:"var(--pr)"}}>{c.n}</td>
                <td><span className={`bx dot ${a.status==="Present"?"present":a.status==="Absent"?"absent":"leave"}`}>{a.status}</span></td>
              </tr>);
            })}</tbody>
          </table></div>
        </div>
      )}
      {tab==="shift"&&(
        <div className="card"><div className="ch"><div className="ct">Shift Coverage</div></div><div className="cb">
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            {INIT_SHIFTS.map(s=>{
              const se=emps.filter(e=>e.shift===s.name);const p=att.filter(a=>se.some(e=>e.id===a.empId)&&a.status==="Present").length;
              const rate=se.length?Math.round(p/se.length*100):0;
              return(<div key={s.id} style={{background:"var(--sf2)",borderRadius:"var(--rs)",padding:16}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                  <div style={{fontWeight:700,fontSize:14}}>{s.name}</div>
                  <div style={{fontFamily:"var(--mo)",fontSize:12,color:"var(--pr)"}}>{p}/{se.length}</div>
                </div>
                <div className="pb" style={{height:8}}><div className="pf" style={{width:`${rate}%`,background:"var(--pr)"}}/></div>
                <div style={{fontSize:11,color:"var(--tx2)",marginTop:6}}>{rate}% coverage</div>
              </div>);
            })}
          </div>
        </div></div>
      )}
    </div>
  );
}

function SettingsPage({showToast,esslStatus,onSaveEsslConfig,onConnectEssl,onDisconnectEssl,onPullEsslLogs,onSyncEssl,onSeedEmployees}){
  const [cfg,setCfg]=useState({biometric:true,face:true,rfid:true,autoBreak:false,email:true,sms:false,accessAlert:true,dailyReport:true,overtime:true,halfDay:true,workHours:"9",breakMins:"30",lateMin:"15",bufferMin:"10"});
  const [esslCfg,setEsslCfg]=useState({ip:"",port:4370,machineNo:1,mode:"mock"});
  const tgl=k=>setCfg(p=>({...p,[k]:!p[k]}));
  const set=(k,v)=>setCfg(p=>({...p,[k]:v}));
  const sections=[
    {title:"Biometric Configuration",keys:[
      {id:"biometric",l:"Fingerprint Authentication",d:"Enable fingerprint-based attendance"},
      {id:"face",l:"Face Recognition",d:"AI-powered facial verification"},
      {id:"rfid",l:"RFID Card Access",d:"Smart card check-in"},
      {id:"autoBreak",l:"Auto Break Detection",d:"Automatically log breaks by idle time"},
    ]},
    {title:"Notifications & Alerts",keys:[
      {id:"email",l:"Email Notifications",d:"Send alerts to manager email"},
      {id:"sms",l:"SMS Alerts",d:"Text message for critical events"},
      {id:"accessAlert",l:"Access Denied Alert",d:"Immediate alert on unauthorized attempt"},
      {id:"dailyReport",l:"Daily Summary Report",d:"Auto-send end-of-day report"},
    ]},
    {title:"Work Time Rules",inputs:[
      {id:"workHours",l:"Standard Work Hours (per day)",u:"hrs"},
      {id:"breakMins",l:"Allowed Break Duration",u:"mins"},
      {id:"lateMin",l:"Late Mark Threshold",u:"mins"},
      {id:"bufferMin",l:"Shift Buffer Time",u:"mins"},
    ]},
  ];
  return(
    <div style={{maxWidth:720}}>
      {sections.map(sec=>(
        <div key={sec.title} className="sss">
          <div className="sst">{sec.title}</div>
          {sec.keys?.map(row=>(
            <div key={row.id} className="ssr">
              <div><div className="ssl">{row.l}</div><div className="ssd">{row.d}</div></div>
              <Toggle on={cfg[row.id]} set={v=>tgl(row.id)}/>
            </div>
          ))}
          {sec.inputs?.map(row=>(
            <div key={row.id} className="ssr">
              <div className="ssl">{row.l}</div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <input className="fc" style={{width:80,textAlign:"center"}} type="number" value={cfg[row.id]} onChange={e=>set(row.id,e.target.value)}/>
                <span style={{fontSize:13,color:"var(--tx2)"}}>{row.u}</span>
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className="sss">
        <div className="sst">ESSL Machine Integration</div>
        <div style={{display:"grid",gap:14,marginBottom:12}}>
          <div className="fgr">
            <div className="fg"><label className="fl">Machine IP</label><input className="fc" placeholder="e.g. 192.168.1.201" value={esslCfg.ip} onChange={(e)=>setEsslCfg((p)=>({...p,ip:e.target.value}))}/></div>
            <div className="fg"><label className="fl">Port</label><input className="fc" type="number" value={esslCfg.port} onChange={(e)=>setEsslCfg((p)=>({...p,port:Number.parseInt(e.target.value,10)||4370}))}/></div>
          </div>
          <div className="fgr">
            <div className="fg"><label className="fl">Machine No</label><input className="fc" type="number" value={esslCfg.machineNo} onChange={(e)=>setEsslCfg((p)=>({...p,machineNo:Number.parseInt(e.target.value,10)||1}))}/></div>
            <div className="fg"><label className="fl">Mode</label><select className="fc" value={esslCfg.mode} onChange={(e)=>setEsslCfg((p)=>({...p,mode:e.target.value}))}><option value="mock">Mock (for testing)</option><option value="live">Live ESSL Device</option></select></div>
          </div>
        </div>
        <div className="ssr">
          <div>
            <div className="ssl">Connection Status</div>
            <div className="ssd">{esslStatus?.connected ? `Connected (${esslStatus?.config?.mode || "unknown"})` : "Disconnected"}</div>
          </div>
          <span className={`bx ${esslStatus?.connected ? "active" : "inactive"}`}>{esslStatus?.connected ? "Connected" : "Disconnected"}</span>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:14}}>
          <button className="btn bo" onClick={()=>onSaveEsslConfig(esslCfg)}>Save Config</button>
          <button className="btn bp" onClick={()=>onConnectEssl(esslCfg)}>Connect</button>
          <button className="btn bo" onClick={onDisconnectEssl}>Disconnect</button>
          <button className="btn bo" onClick={onPullEsslLogs}>Pull Logs</button>
          <button className="btn bp" onClick={onSyncEssl}>Sync Attendance</button>
        </div>
      </div>

      <div className="sss">
        <div className="sst">Scale & Performance</div>
        <div className="ssr">
          <div>
            <div className="ssl">Generate Large Workforce Dataset</div>
            <div className="ssd">Seed 2000 additional employees for load testing and realistic scale behavior.</div>
          </div>
          <button className="btn bp" onClick={()=>onSeedEmployees(2000)}>Seed 2000 Employees</button>
        </div>
      </div>

      <button className="btn bp" onClick={()=>showToast("Settings saved!")}>Save Settings</button>
    </div>
  );
}

/* ─── LOGIN ───────────────────────────────────── */
function Login({onLogin}){
  const [email,setEmail]=useState("admin@optimizercm.com");
  const [pass,setPass]=useState("admin123");
  const [loading,setLoading]=useState(false);
  const [err,setErr]=useState("");
  const submit=()=>{
    setErr("");
    if(!email||!pass){setErr("Please fill all fields.");return;}
    setLoading(true);
    setTimeout(()=>{setLoading(false);onLogin();},1200);
  };
  return(
    <div className="lp">
      <div className="lc">
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:32,justifyContent:"center"}}>
          <div className="logo"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></div>
          <div><div style={{fontWeight:800,fontSize:16,color:"var(--tx)"}}>OptimizeRCM</div><div style={{fontSize:10,color:"var(--tx2)"}}>Workforce Control System</div></div>
        </div>
        <div style={{fontSize:22,fontWeight:800,textAlign:"center",marginBottom:6}}>Welcome Back 👋</div>
        <div style={{fontSize:13,color:"var(--tx2)",textAlign:"center",marginBottom:28}}>Sign in to access your dashboard</div>
        {err&&<div style={{background:"var(--erb)",border:"1px solid #fca5a5",borderRadius:"var(--rs)",padding:"10px 14px",fontSize:13,color:"var(--er)",marginBottom:16}}>⚠️ {err}</div>}
        <div style={{display:"grid",gap:14,marginBottom:20}}>
          <div className="fg"><label className="fl">Email</label><input className="fc" type="email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/></div>
          <div className="fg"><label className="fl">Password</label><input className="fc" type="password" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/></div>
        </div>
        <button className="btn bp" style={{width:"100%",padding:"11px",fontSize:14,justifyContent:"center"}} onClick={submit} disabled={loading}>
          {loading?"Signing in…":"Sign In →"}
        </button>
        <div style={{marginTop:20,textAlign:"center",fontSize:12,color:"var(--tx2)"}}>Demo credentials pre-filled — just click Sign In.</div>
      </div>
    </div>
  );
}

/* ─── NAV ─────────────────────────────────────── */
const NAV=[
  {sec:"MAIN",      id:"dashboard",    label:"Dashboard",      icon:"⬡"},
  {sec:"MANAGE",    id:"employees",    label:"Employees",      icon:"👥"},
  {sec:"MANAGE",    id:"attendance",   label:"Attendance",     icon:"📋"},
  {sec:"MANAGE",    id:"access",       label:"Access Control", icon:"🔐",badge:true},
  {sec:"CATEGORIES",id:"departments",  label:"Departments",    icon:"🏢"},
  {sec:"CATEGORIES",id:"shifts",       label:"Shifts",         icon:"🕐"},
  {sec:"ANALYTICS", id:"reports",      label:"Reports",        icon:"📊"},
  {sec:"SYSTEM",    id:"settings",     label:"Settings",       icon:"⚙️"},
];
const SECS=[...new Set(NAV.map(n=>n.sec))];
const TITLES={dashboard:"Dashboard",employees:"Employee Management",attendance:"Attendance Management",access:"Access Control",departments:"Department Management",shifts:"Shift Management",reports:"Reports & Analytics",settings:"Attendance Settings"};

/* ─── ROOT ────────────────────────────────────── */
export default function App(){
  const [loggedIn,setLoggedIn]=useState(false);
  const [page,setPage]=useState("dashboard");
  const [col,setCol]=useState(false);
  const [clock,setClock]=useState("");
  const [globalSearch,setGlobalSearch]=useState("");
  const [toasts,setToasts]=useState([]);
  const [emps,setEmps]=useState(INIT_EMPS);
  const [att,setAtt]=useState(INIT_ATT);
  const [logs,setLogs]=useState(INIT_LOGS);
  const [depts,setDepts]=useState(INIT_DEPTS);
  const [shifts,setShifts]=useState(INIT_SHIFTS);
  const [dashboardData,setDashboardData]=useState({ summary:{}, trends:{}, applicants:[], announcements:[], tasks:[], events:[], teams:[], leaveRequests:[], employeeTypes:{ onsite:0, remote:0, hybrid:0 }, performance:[] });
  const [esslStatus,setEsslStatus]=useState({ connected:false, config:{ mode:"mock", ip:"", port:4370, machineNo:1 }, lastSyncAt:null, lastFetchCount:0 });

  useEffect(()=>{
    const t=setInterval(()=>setClock(new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})),1000);
    setClock(new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}));
    return()=>clearInterval(t);
  },[]);

  const showToast=useCallback((msg,type="")=>{
    const id=Date.now();
    setToasts(p=>[{id,msg,type},...p]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),3500);
  },[]);

  useEffect(()=>{
    let mounted=true;

    const loadData=async()=>{
      try{
        const [empRes,attRes,logRes,deptRes,shiftRes,dashboardRes,esslRes]=await Promise.all([
          employeeService.getAll({ page: 1, limit: 2500 }),
          attendanceService.getAll(),
          accessService.getAll(),
          departmentService.getAll(),
          shiftService.getAll(),
          dashboardService.getAll(),
          esslService.getStatus(),
        ]);

        if(!mounted) return;

        setEmps((empRes.data?.data || []).map((e,i)=>({
          ...e,
          ini: e.ini || ini(e.name || "NA"),
          av: e.av || AVC[i % AVC.length],
        })));

        setAtt((attRes.data?.data || []).map((a)=>({
          ...a,
          breaks: Array.isArray(a.breaks) ? a.breaks : [],
        })));

        setLogs(logRes.data?.data || []);

        setDepts((deptRes.data?.data || []).map((d,i)=>({
          ...d,
          color: Number.isInteger(d.color) ? d.color : i % DC.length,
        })));

        setShifts((shiftRes.data?.data || []).map((s,i)=>({
          ...s,
          color: Number.isInteger(s.color) ? s.color : i % SC.length,
          days: Array.isArray(s.days) ? s.days : [],
        })));

        setDashboardData(dashboardRes.data?.data || { summary:{}, trends:{}, applicants:[], announcements:[], tasks:[], events:[], teams:[], leaveRequests:[], employeeTypes:{ onsite:0, remote:0, hybrid:0 }, performance:[] });
        setEsslStatus(esslRes.data?.data || { connected:false, config:{ mode:"mock" } });
      }catch{
        if(mounted){
          showToast("Using local data: backend not reachable","warning");
        }
      }
    };

    loadData();
    return()=>{mounted=false;};
  },[showToast]);

  const onAddEmployee=async(payload)=>{
    const av=AVC[emps.length % AVC.length];
    const iniValue=ini(payload.name);
    const res=await employeeService.create({ ...payload, ini: iniValue, av });
    const created=res.data?.data;
    if(created){
      setEmps((p)=>[...p,{ ...created, ini: created.ini || iniValue, av: created.av || av }]);
    }
  };

  const onUpdateEmployee=async(id,payload)=>{
    const res=await employeeService.update(id,payload);
    const updated=res.data?.data;
    if(updated){
      setEmps((p)=>p.map((e)=>e.id===id?{ ...updated, ini: updated.ini || ini(updated.name || e.name), av: updated.av || e.av }:e));
    }
  };

  const onDeleteEmployee=async(id)=>{
    await employeeService.delete(id);
    setEmps((p)=>p.filter((e)=>e.id!==id));
  };

  const onAddDepartment=async(payload)=>{
    const res=await departmentService.create(payload);
    const created=res.data?.data;
    if(created){
      setDepts((p)=>[...p,{ ...created, color: Number.isInteger(created.color) ? created.color : p.length % DC.length }]);
    }
  };

  const onUpdateDepartment=async(id,payload)=>{
    const res=await departmentService.update(id,payload);
    const updated=res.data?.data;
    if(updated){
      setDepts((p)=>p.map((d)=>d.id===id?{ ...updated, color: Number.isInteger(updated.color) ? updated.color : d.color }:d));
    }
  };

  const onDeleteDepartment=async(id)=>{
    await departmentService.delete(id);
    setDepts((p)=>p.filter((d)=>d.id!==id));
  };

  const onAddShift=async(payload)=>{
    const res=await shiftService.create(payload);
    const created=res.data?.data;
    if(created){
      setShifts((p)=>[...p,{ ...created, color: Number.isInteger(created.color) ? created.color : p.length % SC.length }]);
    }
  };

  const onUpdateShift=async(id,payload)=>{
    const res=await shiftService.update(id,payload);
    const updated=res.data?.data;
    if(updated){
      setShifts((p)=>p.map((s)=>s.id===id?{ ...updated, color: Number.isInteger(updated.color) ? updated.color : s.color }:s));
    }
  };

  const onDeleteShift=async(id)=>{
    await shiftService.delete(id);
    setShifts((p)=>p.filter((s)=>s.id!==id));
  };

  const onAddLog=async(payload)=>{
    const res=await accessService.log(payload);
    const created=res.data?.data;
    if(created){
      setLogs((p)=>[created,...p]);
    }
  };

  const onBiometricPunch=async(p)=>{
    if(p.mode==="Check In"){
      await attendanceService.checkIn({ empId: p.empId, name: p.emp, method: "Biometric" });
    }else if(p.mode==="Check Out"){
      await attendanceService.checkOut(p.empId);
    }else if(p.mode==="Break Start"){
      await attendanceService.breakStart(p.empId, { name: p.emp, method: "Biometric" });
    }else if(p.mode==="Break End"){
      await attendanceService.breakEnd(p.empId);
    }else{
      return;
    }

    const attRes=await attendanceService.getAll();
    setAtt((attRes.data?.data || []).map((a)=>({
      ...a,
      breaks: Array.isArray(a.breaks) ? a.breaks : [],
    })));
  };

  const onCreateAnnouncement=async(payload)=>{
    const res=await dashboardService.createAnnouncement(payload);
    const created=res.data?.data;
    if(created){
      setDashboardData((p)=>({ ...p, announcements:[created, ...(p.announcements || [])] }));
    }
  };

  const onCreateTask=async(payload)=>{
    const res=await dashboardService.createTask(payload);
    const created=res.data?.data;
    if(created){
      setDashboardData((p)=>({ ...p, tasks:[created, ...(p.tasks || [])] }));
    }
  };

  const onUpdateTask=async(id,payload)=>{
    const res=await dashboardService.updateTask(id,payload);
    const updated=res.data?.data;
    if(updated){
      setDashboardData((p)=>({ ...p, tasks:(p.tasks || []).map((task)=>task.id===id?updated:task) }));
    }
  };

  const onCreateApplicant=async(payload)=>{
    const res=await dashboardService.createApplicant(payload);
    const created=res.data?.data;
    if(created){
      setDashboardData((p)=>({
        ...p,
        applicants:[created, ...(p.applicants || [])],
        summary:{ ...(p.summary || {}), applicants: (p.summary?.applicants || 0) + 1 },
      }));
    }
  };

  const onUpdateApplicant=async(id,payload)=>{
    const res=await dashboardService.updateApplicant(id,payload);
    const updated=res.data?.data;
    if(updated){
      setDashboardData((p)=>({ ...p, applicants:(p.applicants || []).map((app)=>app.id===id?updated:app) }));
    }
  };

  const onCreateEvent=async(payload)=>{
    const res=await dashboardService.createEvent(payload);
    const created=res.data?.data;
    if(created){
      setDashboardData((p)=>({ ...p, events:[created, ...(p.events || [])] }));
    }
  };

  const onSeedEmployees=async(count=2000)=>{
    const res=await employeeService.seed(count);
    showToast(res.data?.message || `Seeded ${count} employees`);

    const empRes=await employeeService.getAll({ page: 1, limit: 2500 });
    setEmps((empRes.data?.data || []).map((e,i)=>({
      ...e,
      ini: e.ini || ini(e.name || "NA"),
      av: e.av || AVC[i % AVC.length],
    })));
  };

  const onSaveEsslConfig=async(config)=>{
    const res=await esslService.saveConfig(config);
    setEsslStatus(res.data?.data || esslStatus);
    showToast("ESSL config saved");
  };

  const onConnectEssl=async(config)=>{
    const res=await esslService.connect(config);
    setEsslStatus(res.data?.data || esslStatus);
    showToast("ESSL connected");
  };

  const onDisconnectEssl=async()=>{
    const res=await esslService.disconnect();
    setEsslStatus(res.data?.data || esslStatus);
    showToast("ESSL disconnected","warning");
  };

  const onPullEsslLogs=async()=>{
    const res=await esslService.pullLogs();
    showToast(`Fetched ${res.data?.count || 0} logs from ESSL`);
  };

  const onSyncEssl=async()=>{
    const res=await esslService.sync();
    showToast(`Synced ${res.data?.data?.synced || 0} records from ESSL`);

    const [attRes,statusRes]=await Promise.all([
      attendanceService.getAll(),
      esslService.getStatus(),
    ]);

    setAtt((attRes.data?.data || []).map((a)=>({
      ...a,
      breaks: Array.isArray(a.breaks) ? a.breaks : [],
    })));
    setEsslStatus(statusRes.data?.data || esslStatus);
  };

  const denied=logs.filter(l=>l.status==="Denied").length;

  if(!loggedIn) return(<><style>{G}</style><Login onLogin={()=>setLoggedIn(true)}/></>);

  return(
    <>
      <style>{G}</style>
      <Toast toasts={toasts} rm={id=>setToasts(p=>p.filter(t=>t.id!==id))}/>
      <div className="app">
        {/* SIDEBAR */}
        <aside className={`sb ${col?"col":""}`}>
          <div className="sbh">
            <div className="logo"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></div>
            {!col&&<div><div className="lt">OptimizeRCM</div><div className="ls">Workforce Control</div></div>}
          </div>
          <nav className="nb">
            {SECS.map(sec=>(
              <div key={sec}>
                <div className="nsl">{sec}</div>
                {NAV.filter(n=>n.sec===sec).map(n=>(
                  <div key={n.id} className={`ni ${page===n.id?"act":""}`} onClick={()=>setPage(n.id)}>
                    <span className="nic">{n.icon}</span>
                    <span className="nil">{n.label}</span>
                    {n.badge&&denied>0&&<span className="nbg">{denied}</span>}
                  </div>
                ))}
              </div>
            ))}
          </nav>
          <div className="sbf">
            <div className="ur" onClick={()=>setPage("settings")}>
              <div className="ua">AD</div>
              {!col&&<div style={{flex:1,minWidth:0}}><div className="un">Admin</div><div className="uro">Super Admin</div></div>}
            </div>
          </div>
        </aside>
        {/* MAIN */}
        <div className="ma">
          <header className="tb">
            <button className="tbt" onClick={()=>setCol(c=>!c)}>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="1" y1="4" x2="15" y2="4"/><line x1="1" y1="8" x2="15" y2="8"/><line x1="1" y1="12" x2="15" y2="12"/>
              </svg>
            </button>
            <div className="srch" style={{minWidth:260,maxWidth:420,flex:"1 1 360px",marginRight:8}}>
              <span style={{color:"var(--tx2)",fontSize:14}}>🔍</span>
              <input
                placeholder="Search by name, employee ID, or department"
                value={globalSearch}
                onChange={(e)=>setGlobalSearch(e.target.value)}
              />
            </div>
            <div className="bc">Home &nbsp;/&nbsp; <span>{TITLES[page]}</span></div>
            <div className="tbr">
              <div className="clk">🕐 {clock}</div>
              <button className="tbb" onClick={()=>showToast("No new notifications","warning")}>🔔{denied>0&&<span className="nd"/>}</button>
              <div className="tbu" onClick={()=>setPage("settings")}>
                <div className="tba">AD</div><span className="tbn">Admin</span>
              </div>
              <button className="btn bo bsm" onClick={()=>setLoggedIn(false)}>Logout</button>
            </div>
          </header>
          <main className="pc">
            <div className="ph">
              <div><div className="ptt">{TITLES[page]}</div><div className="pts">{new Date().toLocaleDateString("en-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</div></div>
            </div>
            {page==="dashboard"   &&<Dashboard   emps={emps} att={att} logs={logs} dashboardData={dashboardData} setPage={setPage}/>}
            {page==="employees"   &&<EmployeePage emps={emps} setEmps={setEmps} depts={depts} shifts={shifts} showToast={showToast} onAddEmployee={onAddEmployee} onUpdateEmployee={onUpdateEmployee} onDeleteEmployee={onDeleteEmployee} globalSearch={globalSearch}/>}
            {page==="attendance"  &&<AttendancePage emps={emps} att={att} showToast={showToast} onBiometricPunch={onBiometricPunch} globalSearch={globalSearch}/>}
            {page==="access"      &&<AccessPage logs={logs} setLogs={setLogs} showToast={showToast} onAddLog={onAddLog}/>}
            {page==="departments" &&<DepartmentsPage depts={depts} setDepts={setDepts} emps={emps} showToast={showToast} onAddDepartment={onAddDepartment} onUpdateDepartment={onUpdateDepartment} onDeleteDepartment={onDeleteDepartment}/>}
            {page==="shifts"      &&<ShiftsPage shifts={shifts} setShifts={setShifts} emps={emps} showToast={showToast} onAddShift={onAddShift} onUpdateShift={onUpdateShift} onDeleteShift={onDeleteShift}/>}
            {page==="reports"     &&<ReportsPage emps={emps} att={att} showToast={showToast}/>}
            {page==="settings"    &&<SettingsPage showToast={showToast} esslStatus={esslStatus} onSaveEsslConfig={onSaveEsslConfig} onConnectEssl={onConnectEssl} onDisconnectEssl={onDisconnectEssl} onPullEsslLogs={onPullEsslLogs} onSyncEssl={onSyncEssl} onSeedEmployees={onSeedEmployees}/>}
          </main>
        </div>
      </div>
    </>
  );
}
