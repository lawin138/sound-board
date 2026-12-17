'use strict';

const sounds = ['applause', 'boo', 'Busy-Phone', 'Exotic-flute', 'tada', 'victory'];

sounds.forEach((sound) => {
  const btns = document.createElement('button');
  btns.classList.add('btn');

  btns.innerText = sound;
  btns.addEventListener('click', () => {
    shopSounds();

    document.getElementById(sound).play();
  });

  document.getElementById('buttons').appendChild(btns);
});

function shopSounds() {
  sounds.forEach((sound) => {
    const song = document.getElementById(sound);

    song.pause();
    song.currentTime = 0;
  });
}
