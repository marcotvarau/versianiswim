(function() {
  function parseHolidayLines(jsonStr) {
    try { return JSON.parse(jsonStr || '[]'); } catch(e) { return []; }
  }

  function isHoliday(date, holidayList) {
    const iso = date.toISOString().slice(0,10);
    return holidayList.includes(iso);
  }

  function isBusinessDay(date, holidayList){
    const day = date.getDay(); // 0=Dom,6=Sáb
    return day !== 0 && day !== 6 && !isHoliday(date, holidayList);
  }

  function addBusinessDays(startDate, days, holidayList){
    const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    let added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      if (isBusinessDay(d, holidayList)) added++;
    }
    return d;
  }

  function fmtPtBR(date){
    const day = new Intl.DateTimeFormat('pt-BR', { day: 'numeric' }).format(date);
    const mon = new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(date);
    return `${day} de ${mon}`;
  }

  function renderAll(){
    document.querySelectorAll('.delivery-estimate').forEach(el => {
      const max = parseInt(el.dataset.max || '0', 10);
      const holidays = parseHolidayLines(el.dataset.holidays);
      const today = new Date();

      // (opcional) cutoff diário – descomente para considerar pedidos após 14h como D+1
      // if (today.getHours() >= 14) today.setDate(today.getDate() + 1);

      const dTo = addBusinessDays(today, Math.max(0, max), holidays);
      const toSpan = el.querySelector('.delivery-estimate__to');
      if (toSpan) toSpan.textContent = `até ${fmtPtBR(dTo)}`;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();