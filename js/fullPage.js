(() => {
    "use strict";
    
    const pnls = document.querySelectorAll('.panel').length;
    let scdir, hold = false;
  
    const _scrollY = (obj) => {
      let slength, plength, pan;
      const step = 100;
      const vh = window.innerHeight / 100;
      const vmin = Math.min(window.innerHeight, window.innerWidth) / 100;
  
      pan = (this.id === 'well') ? this : obj;
  
      if (!pan) {
        return;
      }
  
      plength = parseInt(pan.offsetHeight / (pan.id === 'well' ? vh : vmin));
      slength = parseInt(pan.style.transform.replace('translateY(', '') || 0);
  
      if (scdir === 'up' && Math.abs(slength) < (plength - plength / pnls)) {
        slength -= step;
      } else if (scdir === 'down' && slength < 0) {
        slength += step;
      } else if (scdir === 'top') {
        slength = 0;
      }
  
      if (!hold) {
        hold = true;
        pan.style.transform = `translateY(${slength}vh)`;
        setTimeout(() => {
          hold = false;
        }, 1000);
      }
      
      console.log(`${scdir}:${slength}:${plength}:${(plength - plength / pnls)}`);
    };
  
    const _swipe = (obj) => {
      let swdir, sX, sY, dX, dY;
      const threshold = 100;
      const slack = 50;
      const alT = 500;
      let elT, stT;
  
      obj.addEventListener('touchstart', (e) => {
        const tchs = e.changedTouches[0];
        swdir = 'none';
        sX = tchs.pageX;
        sY = tchs.pageY;
        stT = Date.now();
      }, false);
  
      obj.addEventListener('touchmove', (e) => {
        e.preventDefault(); // Prevent scrolling when inside DIV
      }, false);
  
      obj.addEventListener('touchend', (e) => {
        const tchs = e.changedTouches[0];
        dX = tchs.pageX - sX;
        dY = tchs.pageY - sY;
        elT = Date.now() - stT; 
  
        if (elT <= alT) {
          if (Math.abs(dX) >= threshold && Math.abs(dY) <= slack) {
            swdir = (dX < 0) ? 'left' : 'right';
          } else if (Math.abs(dY) >= threshold && Math.abs(dX) <= slack) {
            swdir = (dY < 0) ? 'up' : 'down';
          }
  
          if (obj.id === 'well') {
            if (swdir === 'up' || (swdir === 'down' && obj.style.transform !== 'translateY(0)')) {
              scdir = swdir;
              _scrollY(obj);
              e.stopPropagation();
            }
          }
        }
      }, false);
    };
  
    // Assignments
    const well = document.getElementById('well');
    well.style.transform = 'translateY(0)';
    
    well.addEventListener('wheel', (e) => {
      scdir = e.deltaY < 0 ? 'down' : 'up';
      e.stopPropagation();
    });
  
    well.addEventListener('wheel', _scrollY);
    _swipe(well);
  
    const tops = document.querySelectorAll('.top');
    tops.forEach(top => {
      top.addEventListener('click', () => {
        scdir = 'top';
        _scrollY(well);
      });
    });
  })();