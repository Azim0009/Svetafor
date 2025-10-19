const red = document.querySelector('.red');
const yellow = document.querySelector('.yellow');
const green = document.querySelector('.green');

let cnt = 0;

function svetafor() {
  red.classList.remove('knopka');
  yellow.classList.remove('knopka');
  green.classList.remove('knopka');

  if (cnt === 0) {
    red.classList.add('knopka');
    setTimeout(() => {
      cnt = 1;
      svetafor();
    }, 10000);
  } else if (cnt === 1) {
    yellow.classList.add('knopka');
    setTimeout(() => {
      cnt = 2;
      svetafor();
    }, 3000); 
  } else if (cnt === 2) {
    green.classList.add('knopka');
    setTimeout(() => {
      cnt = 0;
      svetafor();
    }, 2000); 
  }
}

svetafor(); 
