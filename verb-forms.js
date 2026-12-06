// Only list attested verb forms. Suffixes alone also match nouns like "speed".
const reviewVerbForm = (() => {
  const forms = new Map();
  function add(label, pairs) {
    for (const pair of pairs.trim().split(/\s+/)) {
      const [form, base] = pair.split('/');
      forms.set(form, base+'의 '+label);
    }
  }
  add('과거형 동사', `
    sped/speed went/go saw/see said/say came/come ran/run sat/sit began/begin became/become
    blew/blow bought/buy chose/choose did/do felt/feel gave/give grew/grow held/hold
    knew/know lay/lie led/lead made/make shook/shake sold/sell spoke/speak took/take
    was/be were/be won/win wore/wear wrote/write got/get had/have found/find kept/keep
    heard/hear taught/teach thought/think paid/pay built/build caught/catch struck/strike
    left/leave lost/lose shot/shoot agreed/agree announced/announce answered/answer
    asked/ask assembled/assemble assured/assure carried/carry checked/check chirped/chirp
    coasted/coast created/create cried/cry died/die disappeared/disappear dried/dry
    earned/earn expected/expect explained/explain folded/fold gathered/gather glued/glue
    graduated/graduate grinned/grin hammered/hammer happened/happen helped/help
    hovered/hover laughed/laugh learned/learn lifted/lift lived/live looked/look
    moved/move nailed/nail needed/need nodded/nod noticed/notice peered/peer
    practiced/practice quacked/quack rained/rain raised/raise realized/realize
    received/receive remembered/remember responded/respond scored/score seemed/seem
    shivered/shiver shouted/shout showed/show shrugged/shrug slammed/slam smiled/smile
    sounded/sound stared/stare started/start stopped/stop studied/study talked/talk
    tried/try turned/turn walked/walk wanted/want watched/watch weighed/weigh
    wondered/wonder worked/work yelled/yell`);
  add('과거분사', 'been/be blown/blow chosen/choose done/do forgotten/forget seen/see known/know gone/go written/write broken/break eaten/eat taken/take born/bear stuck/stick');
  add('과거형 또는 과거분사', 'called/call canceled/cancel confused/confuse diagnosed/diagnose focused/focus honored/honor illustrated/illustrate measured/measure protected/protect spotted/spot startled/startle worried/worry');
  add('현재분사형(-ing)', `being/be changing/change cheering/cheer coming/come counting/count covering/cover
    doing/do exercising/exercise falling/fall feeling/feel finding/find flying/fly following/follow
    forming/form freckling/freckle getting/get giving/give going/go growing/grow having/have
    jumping/jump keeping/keep knowing/know making/make raining/rain rising/rise rolling/roll
    rumbling/rumble seeing/see shimmering/shimmer shopping/shop shoveling/shovel
    sketching/sketch sledding/sled slithering/slither spinning/spin spotting/spot staying/stay
    stopping/stop swirling/swirl thinking/think trying/try turning/turn waiting/wait watching/watch
    wearing/wear wondering/wonder working/work running/run swimming/swim`);
  add('현재형 동사', 'am/be is/be are/be has/have does/do');
  add('3인칭 단수 현재형', 'appears/appear becomes/become clears/clear clings/cling cools/cool dies/die explains/explain falls/fall gets/get goes/go heats/heat helps/help increases/increase leads/lead learns/learn looks/look makes/make means/mean moves/move picks/pick pushes/push rises/rise rushes/rush scares/scare shows/show works/work hits/hit spins/spin tells/tell touches/touch turns/turn wins/win worries/worry wrecks/wreck');
  add('분사형', 'exhausted/exhaust impressed/impress crowded/crowd determined/determine supposed/suppose');
  return en => forms.get(en.trim().toLowerCase()) || '';
})();
