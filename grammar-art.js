/* Scene markup only. Lesson controls own switching, narration and feedback. */
function grammarArt(unitNumber, sceneIndex, scene, transfer = false) {
  const escapeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const relation = ['inside', 'atop', 'beneath', 'beside'][sceneIndex];
  if (Number(unitNumber) === 20 && relation) {
    const where = ['안에', '위에', '아래에', '옆에'][sceneIndex];
    const caption = transfer ? '고양이가 안락의자 ' + where + ' 있어요.' : '알이 상자 ' + where + ' 있어요.';
    const furniture = transfer
      ? '<span class="ga-chair-back"></span><span class="ga-chair-seat"></span><span class="ga-chair-arm"></span>'
      : '<span class="ga-crate-back"></span><span class="ga-crate-front"></span><span class="ga-crate-rim"></span>';
    const subject = transfer
      ? '<span class="ga-cat">🐈</span>'
      : '<span class="ga-egg"><i></i></span>';
    return '<div class="ga-stage ga-landscape ga-' + relation + (transfer ? ' ga-transfer' : '') +
      '" role="img" aria-label="' + caption + '"><div class="ga-set" aria-hidden="true">' +
      '<span class="ga-shadow"></span><span class="ga-feet"></span>' +
      furniture + subject + '</div></div>';
  }
  const art = String(scene?.art ?? '');
  const caption = escapeText(scene?.caption ?? art);
  const group = Number(unitNumber) <= 5 ? 'forest' : Number(unitNumber) <= 9 ? 'violet' :
    Number(unitNumber) <= 12 ? 'coast' : Number(unitNumber) <= 16 ? 'peach' : 'forest';
  return '<div class="ga-stage ga-generic ga-' + group + '" role="img" aria-label="' + caption +
    '"><div class="ga-props" aria-hidden="true">' + escapeText(art) + '</div></div>';
}
