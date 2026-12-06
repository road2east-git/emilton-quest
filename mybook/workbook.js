// Each row follows a printed vocabulary page, in reading order.
const readingWorkbooks = [
  { start: 3, words: [
    ["announced","발표했다"], ["enviously","부러워하며"], ["assure","확신을 주다"], ["exactly","정확히"], ["precise","정밀한"],
    ["assemble","모이다"], ["proud","자랑스러운"], ["peer","자세히 들여다보다"], ["respond","대답하거나 반응하다"], ["intent","집중한"],
    ["notice","알아차리다"], ["shrug","어깨를 으쓱하다"], ["contraption","특이한 장치"], ["gather","한곳에 모으다"], ["replica","실물과 똑같이 만든 모형"]
  ] },
  { start: 16, words: [
    ["brace","다리를 받쳐 주는 보조기"], ["crutch","목발"], ["rare","드문"], ["agree","동의하다"], ["paid off","노력한 보람이 있었다"],
    ["relay","이어달리기"], ["train","훈련하다"], ["diploma","졸업장"], ["award","상"], ["honor","존경을 표하다"],
    ["success","성공"], ["chance","기회"], ["athlete","운동선수"], ["college","대학"], ["weigh","무게를 재다"]
  ] },
  { start: 29, words: [
    ["opinion","의견"], ["focus","집중하다"], ["illness","질병"], ["politics","정치"], ["chore","집안일"],
    ["right","권리"], ["form","만들다"], ["respect","존중"], ["advice","조언"], ["unusual","흔치 않은"],
    ["earn","노력해서 얻다"], ["equal","동등한"], ["expected","예상되는"], ["positive","확신하는"], ["mural","벽화"]
  ] },
  { start: 42, words: [
    ["troop","무리나 부대"], ["charge","임무를 맡기다"], ["solve","해결하다"], ["rule","규칙"], ["country","나라"],
    ["state","주"], ["member","구성원"], ["law","법"], ["capital","수도"], ["council","의회"],
    ["government","정부"], ["governor","주지사"], ["legislator","법을 만드는 의원"], ["congress","국회"], ["mayor","시장"]
  ] },
  { start: 55, words: [
    ["trail","오솔길"], ["origami","종이접기"], ["tough","어려운"], ["rise","올라가다"], ["disappear","사라지다"],
    ["invisible","눈에 보이지 않는"], ["clump","덩어리로 뭉치다"], ["combine","합치다"], ["pellet","작고 둥근 알갱이"], ["predict","예측하다"],
    ["cling","달라붙다"], ["funnel","깔때기"], ["occur","일어나다"], ["excess","필요한 양을 넘는 부분"], ["damage","손상시키다"]
  ] },
  { start: 68, words: cloudWords.map(({en, ko}) => [en, ko]) },
  { start: 81, words: weatherWords },
  { start: 94, words: motionWords }
];
