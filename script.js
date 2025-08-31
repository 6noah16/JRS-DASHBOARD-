const traders = [
  {name:"AtlasFX", status:"live", equity:20000, pnl:1200, risk:"Low"},
  {name:"NexusTrader", status:"idle", equity:15000, pnl:-400, risk:"Med"},
  {name:"PrimeAlpha", status:"live", equity:50000, pnl:3000, risk:"High"},
  {name:"ZenPips", status:"offline", equity:10000, pnl:200, risk:"Low"},
  {name:"EuroRanger", status:"live", equity:30000, pnl:800, risk:"Med"},
];

const tbody = document.getElementById("leaderboard-body");

function renderTable() {
  tbody.innerHTML = "";
  traders.sort((a,b)=>b.pnl-a.pnl);
  traders.forEach((t,i)=>{
    const row = document.createElement("tr");
    row.className = "border-b border-slate-700 hover:bg-slate-800/30";
    row.innerHTML = `
      <td class="py-2 px-3">${i+1}</td>
      <td class="py-2 px-3">${t.name}</td>
      <td class="py-2 px-3"><span class="status-${t.status}">${t.status.toUpperCase()}</span></td>
      <td class="py-2 px-3">${t.pnl.toLocaleString()} €</td>
      <td class="py-2 px-3">${t.equity.toLocaleString()} €</td>
      <td class="py-2 px-3">${t.risk}</td>
    `;
    tbody.appendChild(row);
  });
}

// Simulate PnL changes every 2 seconds
setInterval(()=>{
  traders.forEach(t=>{
    t.pnl += Math.round((Math.random()-0.5)*200);
  });
  renderTable();
}, 2000);

renderTable();
