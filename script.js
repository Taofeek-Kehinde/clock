const clock = document.querySelector('.clock');

const tick = () => {

    const now = new Date();

    const h = now.getDate();
    const m = now.getMonth();
    const s = now.getFullYear();

   const html = `
   <span>${h}</span>  :
   <span>${m}</span> :
   <span>${s}</span>  
   `;

   clock.innerHTML = html;
};

setInterval (tick, 1000);