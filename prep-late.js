// Terms checked against the photographed workbook. Example sentences are original.
const weatherWords = [
  ['gust','돌풍','A gust flipped my cap.','갑자기 분 바람에 모자가 뒤집혔어요.'],
  ['chilly','쌀쌀한','My hands feel chilly.','손이 시릴 만큼 쌀쌀해요.'],
  ['forecast','예보하다','Can you forecast rain?','비가 올지 예보할 수 있나요?'],
  ['prepare','준비하다','We prepare our bags early.','우리는 미리 가방을 준비해요.'],
  ['flash','섬광','A flash lit the sky.','번쩍이는 빛이 하늘을 밝혔어요.'],
  ['rumble','우르릉거리는 소리','A low rumble woke me.','낮게 우르릉거리는 소리에 잠을 깼어요.'],
  ['supply','쓰려고 준비해 둔 물품','Our water supply is ready.','쓸 물을 미리 마련해 뒀어요.'],
  ['cancel','취소하다','We may cancel the picnic.','소풍을 취소할 수도 있어요.'],
  ['bundle up','옷을 따뜻하게 챙겨 입다','Bundle up before you leave.','나가기 전에 따뜻하게 입으세요.'],
  ['layer','층 또는 겹','One layer of snow covers the bench.','눈 한 겹이 벤치를 덮어요.'],
  ['swirl','빙빙 돌다','Leaves swirl in the wind.','나뭇잎이 바람에 빙빙 돌아요.'],
  ['protect','보호하다','Boots protect my feet.','장화가 내 발을 보호해요.'],
  ['shelter','대피처','The hikers found shelter.','등산객들이 피할 곳을 찾았어요.'],
  ['predict','예측하다','I predict a windy day.','바람이 부는 날이 될 거라고 예상해요.'],
  ['arrive','도착하다','Dark clouds arrive at noon.','한낮에 먹구름이 도착해요.']
];
const motionWords = [
  ['spot','얼룩을 내다','Drops spot the paper.','물방울들이 종이에 얼룩을 만들어요.'],
  ['splatter','튀기다','Boots splatter muddy water.','장화가 흙탕물을 튀겨요.'],
  ['scatter','흩뿌리다','The wind can scatter seeds.','바람이 씨앗을 흩뿌릴 수 있어요.'],
  ['rumble','우르릉거리다','Clouds rumble overhead.','머리 위에서 구름이 우르릉거려요.'],
  ['barrel','큰 통','Rain drips into a barrel.','비가 큰 통 안에 똑똑 떨어져요.'],
  ['slither','몸을 구불거리며 미끄러지다','Snakes slither past a rock.','뱀들이 바위를 지나 구불구불 미끄러져 가요.'],
  ['slather','두껍게 바르다','We slather jam on toast.','우리는 토스트에 잼을 두껍게 발라요.'],
  ['glide','미끄러지듯 움직이다','The skaters glide across the ice.','스케이트를 탄 사람들이 얼음 위를 미끄러져 가요.'],
  ['puddle','물웅덩이','A puddle reflects the moon.','물웅덩이에 달이 비쳐요.'],
  ['cover','덮다','Leaves cover the path.','나뭇잎들이 오솔길을 덮어요.'],
  ['creep','살금살금 기어가다','The beetles creep under a leaf.','딱정벌레들이 잎 아래로 살금살금 기어가요.'],
  ['race','속도 겨루기','Our race starts soon.','우리 경주가 곧 시작돼요.'],
  ['curl','둥글게 말다','I curl the ribbon.','나는 리본을 둥글게 말아요.'],
  ['blanket','담요','The blanket keeps us warm.','담요 덕분에 우리는 따뜻해요.'],
  ['shimmer','은은하게 반짝이다','The wet stones shimmer.','젖은 돌들이 은은하게 반짝여요.']
];
const stanleyWords = [
  [['fragile','깨지기 쉬운','This fragile cup needs a box.','깨지기 쉬운 이 컵에는 상자가 필요해요.'],['envelope','봉투','My drawing fits in an envelope.','내 그림이 봉투 안에 들어가요.'],['valuable','귀중한','This photo is valuable to me.','이 사진은 나에게 귀중해요.']],
  [['gust','돌풍','A gust lifts the kite.','돌풍이 연을 들어 올려요.'],['soar','높이 날아오르다','Kites soar above us.','연들이 우리 위로 높이 날아올라요.'],['apologize','사과하다','I apologize for the mix-up.','나는 혼동을 일으킨 것에 대해 사과해요.']],
  [['permission','허락','Ask for permission first.','먼저 허락을 구하세요.'],['suspect','의심하다','We suspect a mistake.','우리는 실수가 있었을지 모른다고 생각해요.'],['frighten','겁주다','Loud bells frighten the kitten.','큰 종소리가 아기 고양이를 겁줘요.']],
  [['escape','탈출하다','The mouse can escape.','쥐가 빠져나갈 수 있어요.'],['swell','부풀다','The balloon begins to swell.','풍선이 부풀기 시작해요.'],['occasion','특별한 때','Today is a happy occasion.','오늘은 기쁜 날이에요.']]
];
const week7Words=()=>units[6].words.map(w=>[w.en,w.ko,w.example,w.translation]);
const termSet=(title,range,words,reverse=false)=>({type:'words',title,range,words,reverse});
const readingTask=(title,range,instruction,frame,translation,prompt)=>({type:'think',title,range,instruction,frame,translation,prompt});
const grammarTask=(unit,range,question,options,answer,why)=>({type:'grammar',unit,range,question,options,answer,why,title:grammarLessons[unit-1].name});
const latePrep={
  15:{title:'날씨에 대비하는 탐정',steps:[
    readingTask('Cloudette 독해 퀴즈 준비','독해 워크북 75~79쪽','클라우데트가 처음에 원한 것과 나중에 한 일을 떠올려요. 둘을 이어 주는 장면을 다시 찾아요.','At first … Later …','처음에는 … 나중에는 …','달라진 점 한 가지'),
    termSet('Unit 7B 뜻 연결 연습','어휘 본책 78~80쪽',week7Words(),true),
    termSet('Lesson 7 새 단어','독해 워크북 81~83쪽',weatherWords),
    readingTask('Get Ready For Weather 읽기','리딩 본책 159~168쪽','날씨에 대비하는 방법 하나를 찾아요. 다음에는 그 방법이 왜 도움이 되는지 알려 주는 그림이나 문장을 짚어요.','I can prepare by …','나는 …하며 준비할 수 있어요.','내가 준비할 것과 그 이유'),
    readingTask('단어로 내 문장 말하기','어휘 워크북 56쪽과 58쪽 수업 준비','어휘 본책에서 아는 단어 하나를 골라 나만의 상황에서 써 봐요. 숙제에는 지정된 뜻만 책에 써요.','I can use this word when …','나는 …할 때 이 단어를 쓸 수 있어요.','내가 고른 단어와 상황')]},
  17:{title:'날씨 토론과 형용사',steps:[
    termSet('Lesson 7 어휘 퀴즈 준비','독해 워크북 81~83쪽',weatherWords,true),
    readingTask('날씨 조언에 근거 더하기','리딩 본책 159~168쪽, 독해 워크북 91~92쪽','친구에게 해 주고 싶은 날씨 조언 하나를 정해요. 책에서 근거를 찾아보고 내 말로 이유를 덧붙여요.','My advice is … because …','내 조언은 …예요. 왜냐하면 …','쓰기 수업에 가져갈 조언과 근거'),
    grammarTask(19,'문법 본책 96~99쪽','어떤 담요인지 특징을 말하는 문장을 골라요.',[['The blanket is soft.','담요가 부드러워요.'],['I fold the blanket.','나는 담요를 접어요.'],['I have a blanket.','나는 담요가 있어요.']],0,'soft는 만졌을 때 어떤 느낌인지 알려 주는 형용사예요.')]},
  22:{title:'날씨 표현과 스탠리의 첫 모험',steps:[
    readingTask('Lesson 7 독해 퀴즈 준비','독해 워크북 88~92쪽','지난 글에서 중요했던 날씨 정보를 하나 떠올려요. 글이나 그림에서 그 정보를 확인할 수 있는 곳을 찾아요.','The picture shows …','그림은 …을 보여줘요.','기억한 정보와 찾은 단서'),
    termSet('Whatever the Weather 새 단어','독해 워크북 94~96쪽',motionWords),
    termSet('스탠리 첫 두 장 핵심 단어','소설 워크북 19쪽',stanleyWords[0]),
    readingTask('Flat Stanley 1~2장','소설 원서 1~22쪽','스탠리의 몸이 달라지면서 새로 할 수 있게 된 일을 찾아요. 어떤 점이 편하고 어떤 점이 힘들까요?','Now Stanley can …','이제 스탠리는 …할 수 있어요.','새로 할 수 있는 일과 내 생각'),
    grammarTask(20,'문법 본책 100~103쪽','연필이 상자 안에 있어요. 어떤 문장일까요?', [['It is on the box.','상자 위에 있어요.'],['It is in the box.','상자 안에 있어요.'],['It is under the box.','상자 아래에 있어요.']],1,'상자의 안쪽 공간에 들어 있으면 in이에요.')]},
  24:{title:'움직이는 날씨와 연 이야기',steps:[
    termSet('Lesson 8 어휘 퀴즈 준비','독해 워크북 94~96쪽',motionWords,true),
    termSet('소설 Unit 1 퀴즈 워밍업','소설 워크북 19~22쪽',stanleyWords[0],true),
    readingTask('날씨 장면 관찰하기','리딩 본책 176~182쪽, 독해 워크북 102~106쪽','움직임이 느껴지는 말을 찾아요. 그 말을 읽었을 때 떠오르는 모습을 손짓으로 표현해요.','I picture …','내 머릿속에는 …이 떠올라요.','찾은 표현과 떠오른 모습'),
    readingTask('Flat Stanley 3장','소설 원서 23~37쪽','누가 무엇을 하다가 문제가 생기는지 찾아요. 일이 벌어지기 전후 인물의 마음이 어떻게 달라졌는지 생각해요.','I think he felt …','내 생각에 그는 …을 느꼈어요.','마음이 달라진 순간')]},
  29:{title:'날씨 글감과 박물관의 사건',steps:[
    readingTask('Lesson 8 독해 퀴즈 준비','독해 워크북 102~106쪽','지난 날씨 작품에서 기억나는 표현을 떠올리고 그 표현이 그려 주는 장면을 말해요.','The words make me imagine …','그 표현을 읽으면 나는 …을 상상해요.','기억나는 표현과 장면'),
    termSet('소설 Unit 2 퀴즈 워밍업','소설 워크북 23~26쪽',stanleyWords[1],true),
    readingTask('Flat Stanley 4장','소설 원서 38~59쪽','박물관에서 생긴 문제를 찾고 스탠리가 어떤 계획을 세우는지 읽어요. 계획을 세우기 전 어떤 단서를 알았나요?','His plan is …','그의 계획은 …예요.','사건의 단서와 계획'),
    readingTask('Get Ready For Weather 글감','쓰기 워크북 30~32쪽 수업 준비','직접 겪은 날씨를 골라요. 그날 본 것, 들은 것, 했던 일 중 두 가지를 말해요.','I remember …','나는 …이 기억나요.','내 글에 넣을 두 가지'),
    grammarTask(17,'문법 본책 104~107쪽, Unit 17~20 복습','친구가 할 수 있는 일을 물어보는 문장을 골라요.',[['The bag is blue.','가방이 파래요.'],['Can you swim?','너는 수영할 수 있니?'],['It is under the bed.','침대 아래에 있어요.']],1,'Can you 뒤에 동작을 넣으면 할 수 있는지 물을 수 있어요.')]},
  31:{title:'스탠리 마지막 장과 독서 보고서',steps:[
    termSet('소설 Unit 3 퀴즈 워밍업','소설 워크북 27~30쪽',stanleyWords[2],true),
    termSet('마지막 장 핵심 단어','소설 워크북 31쪽',stanleyWords[3]),
    readingTask('Flat Stanley 5장','소설 원서 60~72쪽','문제가 어떻게 해결되는지 찾아요. 해결을 도운 인물을 고르고 그렇게 생각한 까닭을 말해요.','The problem changes when …','…할 때 문제가 달라져요.','문제가 바뀐 순간'),
    readingTask('내 독서 보고서 글감','Flat Stanley 전권','친구에게 소개하고 싶은 장면 하나를 골라요. 줄거리는 짧게 말하고 그 장면에 대한 내 느낌을 붙여요.','I recommend this book because …','이 책을 추천하는 이유는 …예요.','내가 소개할 장면과 느낌'),
    termSet('Unit 7 어휘 복습','어휘 본책 Unit 7, 복습 활동지 수업 준비',week7Words(),true)]}
};
