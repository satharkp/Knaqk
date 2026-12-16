// Positions are in track units. A full jump lasts 0.8 seconds.
export const runnerX = 84;
export const ground = 222;
const gravity = 1300;
const jumpSpeed = 520;

export const chargeWord = 'KNAQK';

function plug(x, height, battery = false) {
  return { x, height, battery, collected: false, broken: false, passed: false };
}

export function newRun() {
  return {
    height: 0, speedY: 0, distance: 0, sparks: 0, over: false,
    charge: 0, bonus: 0, feedback: "", remaining: 0,
    plugs: [plug(388, 44), plug(818, 60, true), plug(1278, 44), plug(1728, 50)],
  };
}

export function jump(run) {
  if (!run.over && run.height === 0) run.speedY = jumpSpeed;
}

export function advance(run, dt) {
  const speed = Math.min(445, 285 + run.distance / 64);
  const dx = speed * dt;
  run.distance += dx;
  run.remaining = Math.max(0, run.remaining - dt);
  run.height = Math.max(0, run.height + run.speedY * dt - gravity * dt * dt / 2);
  run.speedY = run.height ? run.speedY - gravity * dt : 0;
  for (const obstacle of run.plugs) {
    obstacle.x -= dx;
    const gap = Math.abs(obstacle.x - runnerX);
    const shielded = run.charge === chargeWord.length;
    if (!obstacle.broken && gap < (obstacle.battery ? 35 : 28) && run.height < obstacle.height - 4) {
      if (!shielded) {
        run.over = true;
        return;
      }
      obstacle.broken = true;
      run.charge = 0;
      run.feedback = 'Saved!';
      run.remaining = .7;
    }
    if (!obstacle.broken && !obstacle.collected && gap < 31 && run.height > 74) {
      obstacle.collected = true;
      run.sparks++;
      if (shielded) run.bonus += 25;
      else run.charge++;
      run.feedback = shielded ? '+50' : run.charge === chargeWord.length ? 'Shield!' : '+25';
      run.remaining = .55;
    }
    if (!obstacle.passed && obstacle.x < runnerX - 31) {
      obstacle.passed = true;
      if (!obstacle.collected && !shielded) run.charge = 0;
    }
    if (obstacle.x < -42) {
      const last = Math.max(...run.plugs.map(item => item.x));
      const battery = Math.random() < .35;
      const spacing = speed * (1.15 + Math.random() * .45);
      Object.assign(obstacle, plug(last + spacing, battery ? 60 : 44, battery));
    }
  }
}

export function score(run) {
  return Math.floor(run.distance / 20) + run.sparks * 25 + run.bonus;
}
