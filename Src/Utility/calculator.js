export const checkLockStatus = (boxes) => {
  const containers = boxes.filter(b => b.clsName === 'container' || b.clsName === 'pallet');
  const locks = boxes.filter(b =>
    [
      'red_locked', 'red_unlocked',
      't-shape_locked', 't-shape_unlocked',
      'yellow_locked', 'yellow_unlocked',
    ].includes(b.clsName)
  );

  let resultText = '';

  containers.forEach(container => {
    let closestLock = null;
    let minDistance = Infinity;

    locks.forEach(lock => {
      const overlapX = Math.max(0, Math.min(container.x2, lock.x2) - Math.max(container.x1, lock.x1));
      const overlapY = Math.max(0, Math.min(container.y2, lock.y2) - Math.max(container.y1, lock.y1));

      const dTop = Math.abs(lock.y2 - container.y1);
      const dBottom = Math.abs(lock.y1 - container.y2);
      const dLeft = Math.abs(lock.x2 - container.x1);
      const dRight = Math.abs(lock.x1 - container.x2);

      const minEdgeDist = Math.min(dTop, dBottom, dLeft, dRight);
      const threshold = 0.05;
      const hasAlignment = overlapX > 0 || overlapY > 0;

      if (hasAlignment && minEdgeDist < threshold && minEdgeDist < minDistance) {
        closestLock = lock;
        minDistance = minEdgeDist;
      }
    });

    if (closestLock) {
      const lockStatus = closestLock.clsName.includes('locked') ? 'Locked' : 'Unlocked';
      const objType = container.clsName === 'pallet' ? 'Pallet' : 'Container';
      resultText = `${objType} is ${lockStatus}`;
    }
  });
  return resultText || 'No lock detected'
};