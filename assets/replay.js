const assignments = document.getElementById('assignments');
const paths = [...document.querySelectorAll('#matches line')];
const weights = [200, 300, 400, 500, 600];
function drawAssignments() {
  const reverse = assignments.querySelector(':checked').value === 'reverse';
  let absoluteError = 0;
  paths.forEach((path, i) => {
    const j = reverse ? weights.length - 1 - i : i;
    path.setAttribute('y2', paths[j].getAttribute('y1'));
    absoluteError += Math.abs(weights[i] - weights[j]);
  });
  document.getElementById('floor').value = absoluteError / (2 * weights.length) + ' g';
}
assignments.hidden = false;
assignments.addEventListener('change', drawAssignments);
drawAssignments();
