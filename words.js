// Sadlier Level Purple word lists. All prompts and examples are original.
const makeWord = (en, ko, example, translation, clue, clueKo, why) => ({
  en, ko, example, translation, clue, clueKo, why
});

window.units = [
  {
    title: "A Sudden Storm",
    ko: "갑작스러운 폭풍",
    words: [
      makeWord("branch", "나뭇가지", "A little owl lands on a branch.", "작은 부엉이가 나뭇가지에 내려앉아요.", "A part of a tree that grows out from its trunk", "나무줄기에서 옆으로 뻗어 나오는 부분", "나무 전체는 tree, 몸통은 trunk, 몸통에서 뻗은 가지는 branch예요."),
      makeWord("brave", "용감한", "The brave rabbit steps into the dark cave.", "용감한 토끼가 어두운 동굴 안으로 들어가요.", "Ready to face something scary", "무서운 일에 맞설 준비가 된", "무섭지만 한 발 내딛는 모습을 떠올려요. brave는 어떤 성격인지 알려줘요."),
      makeWord("dash", "쏜살같이 달리다", "We dash inside when the rain starts.", "비가 내리기 시작하자 우리는 안으로 쏜살같이 달려가요.", "To run somewhere very quickly", "어디론가 아주 빠르게 달려가다", "발이 빠르게 움직이면 동사 dash예요. 요리에서 a dash of salt는 ‘소금 약간’이라는 다른 뜻이에요."),
      makeWord("evening", "저녁", "We hang little lights in the garden every evening.", "우리는 저녁마다 정원에 작은 등을 걸어요.", "The part of the day after the afternoon", "오후가 지나고 밤이 다가오는 시간", "하루의 순서를 morning, afternoon, evening으로 이어 보세요."),
      makeWord("greedy", "욕심 많은", "The greedy crow wants all ten shiny buttons.", "욕심 많은 까마귀가 반짝이는 단추 열 개를 전부 갖고 싶어 해요.", "Wanting much more than you need", "필요한 것보다 훨씬 더 많이 가지려 하는", "배가 고픈 건 hungry, 자기 몫보다 더 가지려는 건 greedy예요."),
      makeWord("pass", "지나가다", "We pass a red gate on our way to school.", "우리는 학교로 가는 길에 빨간 대문을 지나가요.", "To go by a person or a place", "사람이나 장소의 옆을 지나가다", "대문 옆을 지나가는 움직임을 그려 봐요. a bus pass에서는 버스를 탈 때 쓰는 이용권이에요."),
      makeWord("present", "선물", "I wrap a tiny present for my brother.", "나는 남동생에게 줄 작은 선물을 포장해요.", "Something you give to someone as a gift", "다른 사람에게 선물로 주는 것", "리본을 묶어 건네는 상자를 떠올려요. Everyone is present에서는 ‘모두 참석했다’는 뜻이에요."),
      makeWord("stream", "시냇물", "Silver fish swim in the stream behind our camp.", "은빛 물고기들이 우리 야영지 뒤 시냇물에서 헤엄쳐요.", "A small body of flowing water", "가느다랗게 흐르는 작은 물줄기", "숲속에서 졸졸 흐르는 작은 물줄기를 떠올려요. 넓고 큰 강은 river예요."),
      makeWord("trail", "오솔길", "A narrow trail leads to the hilltop.", "좁은 오솔길이 언덕 꼭대기로 이어져요.", "A path that you can follow outdoors", "야외에서 따라 걸을 수 있는 길", "숲길에 발자국이 한 줄로 이어진 장면을 떠올리면 trail을 기억하기 쉬워요."),
      makeWord("wise", "현명한", "Packing a flashlight was a wise choice.", "손전등을 챙긴 건 현명한 선택이었어요.", "Showing good judgment", "잘 생각해서 좋은 판단을 내리는", "나중에 필요할 것을 미리 생각하고 잘 고른 선택에 wise를 쓸 수 있어요.")
    ]
  },
  {
    title: "The Cable Car Is Coming!",
    ko: "케이블카가 오고 있어요!",
    words: [
      makeWord("bench", "긴 의자", "We share a green bench at the station.", "우리는 정류장에서 초록색 긴 의자에 함께 앉아요.", "A long seat for more than one person", "여러 사람이 함께 앉을 수 있는 긴 의자", "공원에서 친구와 나란히 앉을 수 있는 긴 의자가 bench예요."),
      makeWord("bridge", "다리", "A wooden bridge connects the two islands.", "나무다리가 두 섬을 이어요.", "A structure that lets you go over water or a road", "물이나 도로 위를 건너가게 해 주는 구조물", "몸의 다리는 leg, 강 양쪽을 이어 주는 다리는 bridge예요."),
      makeWord("cross", "건너다", "We cross the street with our teacher.", "우리는 선생님과 함께 길을 건너요.", "To go from one side to the other", "한쪽에서 반대편으로 가다", "한쪽에서 출발해 반대쪽에 도착하는 움직임이에요. cross the bridge는 ‘다리를 건너다’예요."),
      makeWord("crowd", "모여 있는 많은 사람들", "A crowd waits for the first cable car.", "많은 사람이 모여 첫 케이블카를 기다려요.", "A large group of people in one place", "한곳에 많이 모여 있는 사람들", "한 사람은 a person, 정류장에 한꺼번에 모인 사람들은 a crowd예요."),
      makeWord("deep", "깊은", "The diver explores a deep pool.", "잠수부가 깊은 물웅덩이를 탐험해요.", "Going a long way down from the top", "위에서 바닥까지의 거리가 먼", "물 위에서 바닥까지가 멀면 deep, 바닥이 가까워 얕으면 shallow예요."),
      makeWord("fresh", "신선한", "We pick fresh strawberries for our picnic.", "우리는 소풍에 가져갈 신선한 딸기를 따요.", "Just grown or picked and still in good condition", "갓 자랐거나 따서 싱싱한", "방금 딴 싱싱한 과일 앞에 fresh를 붙여 보세요."),
      makeWord("frown", "얼굴을 찌푸리다", "I frown when my kite gets stuck.", "연이 걸려 버리자 나는 얼굴을 찌푸려요.", "To pull your eyebrows together when you are unhappy", "기분이 좋지 않아 눈썹 사이를 찌푸리다", "거울 앞에서 두 눈썹을 모아 봐요. 방금 지은 표정도 a frown이라고 해요."),
      makeWord("signal", "신호", "The green light is our signal to go.", "초록불은 우리가 출발해도 된다는 신호예요.", "A sign that gives someone information", "사람에게 정보를 알려 주는 표시", "불빛도, 출발을 알리는 손짓도 signal이 될 수 있어요."),
      makeWord("travel", "여행하다, 이동하다", "We travel by train to a seaside town.", "우리는 기차로 바닷가 마을까지 여행해요.", "To go from one place to another", "한 장소에서 다른 장소로 이동하다", "travel by train에서 by train은 기차로 간다는 뜻이에요. 어떻게 이동하는지 덧붙여 보세요."),
      makeWord("worry", "걱정하다", "I worry about my puppy during the storm.", "폭풍이 치는 동안 나는 강아지가 걱정돼요.", "To feel afraid that something may go wrong", "안 좋은 일이 생길까 봐 마음을 쓰다", "worry about 뒤에 걱정되는 대상을 넣어요. my puppy를 넣으면 강아지를 걱정하는 거예요.")
    ]
  },
  {
    title: "What Makes Waves?", ko: "파도는 어떻게 생길까?",
    words: [
      makeWord("beach", "해변", "We build a sand fort on the beach.", "우리는 해변에 모래 요새를 지어요.", "Land with sand or stones beside the water", "물가에 모래나 돌이 깔린 땅", "수영하다 물 밖으로 나와 모래성을 쌓는 곳을 떠올려요."),
      makeWord("center", "가운데", "Put the star in the center of the circle.", "원 한가운데에 별을 놓으세요.", "The middle of something", "어떤 것의 한가운데", "원의 가장자리에서 똑같이 떨어진 한 점이 가운데예요."),
      makeWord("finally", "마침내", "After three tries, my kite finally flies.", "세 번 시도한 끝에 내 연이 마침내 날아요.", "After waiting or trying for some time", "기다리거나 시도한 끝에", "여러 번 시도하다가 드디어 성공한 순간에 어울려요."),
      makeWord("idea", "생각, 아이디어", "I have an idea for a shell game.", "조개껍데기 놀이에 쓸 아이디어가 있어요.", "A thought or plan in your mind", "머릿속에 떠오른 생각이나 계획", "놀이 방법이 머릿속에 번쩍 떠오르는 장면을 상상해요."),
      makeWord("ocean", "대양, 넓은 바다", "A whale swims across the ocean.", "고래 한 마리가 넓은 바다를 가로질러 헤엄쳐요.", "A huge area of salt water", "아주 넓은 바닷물의 영역", "고래가 먼 거리를 헤엄칠 만큼 넓은 바다예요."),
      makeWord("seashell", "조개껍데기", "Mina finds a pink seashell in the sand.", "미나는 모래 속에서 분홍 조개껍데기를 찾아요.", "A hard outer cover left by a sea animal", "바다 동물이 남긴 단단한 겉껍데기", "sea는 바다, shell은 껍데기예요. 두 낱말을 붙여 보세요."),
      makeWord("stack", "포개어 쌓다", "We stack the cups to make a tower.", "우리는 탑을 만들려고 컵을 포개어 쌓아요.", "To put things one on top of another", "물건을 하나씩 위에 포개 놓다", "접시나 컵을 아래에서 위로 차곡차곡 놓는 동작이에요."),
      makeWord("tiny", "아주 작은", "A tiny crab fits on my thumb.", "아주 작은 게 한 마리가 내 엄지 위에 쏙 올라가요.", "Very small in size", "크기가 매우 작은", "엄지손가락 하나에 쏙 올라갈 만큼 작은 모습을 떠올려요."),
      makeWord("wave", "파도", "A tall wave lifts the little boat.", "높은 파도가 작은 배를 들어 올려요.", "A moving ridge on the surface of water", "물 표면이 솟아오르며 움직이는 물결", "여기서는 배를 위아래로 흔드는 물결을 가리켜요."),
      makeWord("wonder", "궁금해하다", "I wonder why the water looks green.", "나는 물이 왜 초록색으로 보이는지 궁금해요.", "To ask yourself about something", "어떤 일에 대해 스스로 궁금해하다", "머릿속에 ‘왜 그럴까?’ 하는 질문이 생길 때 써요.")
    ]
  },
  {
    title: "A Midnight Rainbow", ko: "한밤중의 무지개",
    words: [
      makeWord("arrive", "도착하다", "We arrive at the cabin before dark.", "우리는 어두워지기 전에 오두막에 도착해요.", "To reach the place you were going to", "가려던 곳에 다다르다", "여행을 마치고 목적지에 발을 딛는 순간을 떠올려요."),
      makeWord("clear", "맑은", "The sky is clear enough to see every star.", "하늘이 맑아서 별이 하나하나 다 보여요.", "Easy to see through, with nothing blocking the view", "가리는 게 없어 잘 보이는", "이 문장에서는 구름이 별을 가리지 않는 하늘을 말해요."),
      makeWord("enormous", "거대한", "The enormous balloon fills our whole room.", "거대한 풍선이 우리 방을 가득 채워요.", "Extremely large", "크기가 엄청나게 큰", "방 하나를 꽉 채울 정도의 풍선을 상상해 보세요."),
      makeWord("exactly", "정확히", "Our clock rings at exactly nine.", "우리 시계는 정확히 아홉 시에 울려요.", "Precisely, with no difference at all", "조금의 차이도 없이 정확하게", "아홉 시에서 일 분도 빠르거나 늦지 않다는 뜻이에요."),
      makeWord("float", "뜨다", "Dry leaves float on the pond.", "마른 잎들이 연못에 떠 있어요.", "To stay on the surface of a liquid", "액체 표면에 떠 있다", "물속에 가라앉지 않고 수면에 머무르는 잎을 떠올려요."),
      makeWord("midnight", "자정", "The date changes at midnight.", "자정이 되면 날짜가 바뀌어요.", "Twelve o'clock at night", "밤 열두 시", "오늘에서 내일로 날짜가 넘어가는 밤 열두 시예요."),
      makeWord("rainbow", "무지개", "A rainbow curves over the field after the rain.", "비가 그친 뒤 들판 위에 무지개가 둥글게 걸려요.", "A band of colors in the sky", "하늘에 생기는 여러 빛깔의 띠", "rain은 비, bow는 휜 활이에요. 비 온 뒤 활처럼 휘어진 빛깔을 떠올려요."),
      makeWord("snowstorm", "눈보라", "We stay indoors during the snowstorm.", "눈보라가 치는 동안 우리는 실내에 있어요.", "A storm with heavy snow", "눈이 많이 내리는 폭풍", "snow와 storm을 이어 보면 눈이 거세게 몰아치는 모습이에요."),
      makeWord("weekend", "주말", "We visit our cousins every weekend.", "우리는 주말마다 사촌들을 만나요.", "Saturday and Sunday together", "토요일과 일요일을 함께 이르는 말", "week는 한 주, end는 끝이에요. 한 주 끝의 이틀을 떠올려요."),
      makeWord("whisper", "속삭이다", "We whisper so the sleepy kitten can rest.", "졸린 아기 고양이가 쉴 수 있도록 우리는 속삭여요.", "To speak in a very soft voice", "아주 작은 소리로 말하다", "옆에 있는 친구에게만 들리게 살짝 말하는 동작이에요.")
    ]
  },
  {
    title: "Pineapple Pancakes", ko: "파인애플 팬케이크",
    words: [
      makeWord("bright", "밝은", "I need a bright lamp to read this tiny recipe.", "이 작은 글씨의 요리법을 읽으려면 밝은 등이 필요해요.", "Giving off a lot of light", "빛을 많이 내는", "요리책의 작은 글씨가 잘 보일 만큼 환한 빛을 생각해요."),
      makeWord("chew", "씹다", "We chew the crunchy apple slices.", "우리는 아삭한 사과 조각을 씹어요.", "To break up food with your teeth", "이로 음식을 잘게 부수다", "음식을 삼키기 전에 이를 움직이는 동작이에요."),
      makeWord("flour", "밀가루", "Dad adds flour to the pancake bowl.", "아빠가 팬케이크 반죽 그릇에 밀가루를 넣어요.", "Powder made by grinding grain for baking", "곡식을 갈아 만든 빵 굽는 가루", "꽃을 뜻하는 flower와 소리는 같지만, 반죽에 넣는 가루는 flour예요."),
      makeWord("forest", "숲", "Tall trees hide the path through the forest.", "키 큰 나무들이 숲을 지나는 길을 가려요.", "A large area covered with trees", "나무가 빽빽하게 자란 넓은 곳", "한두 그루가 아니라 많은 나무가 모여 자라는 장소예요."),
      makeWord("hour", "한 시간", "The bread cools for one hour.", "빵을 한 시간 동안 식혀요.", "A period of sixty minutes", "60분이라는 시간", "시계의 긴바늘이 한 바퀴 돌면 한 시간이 지나가요."),
      makeWord("inn", "작은 여관", "We sleep at a small inn near the ferry.", "우리는 나루터 근처의 작은 여관에서 자요.", "A small place where travelers pay to stay", "여행객이 돈을 내고 묵는 작은 숙소", "여행 가방을 내려놓고 하룻밤 지낼 곳을 떠올려요. 끝에 n이 두 개예요."),
      makeWord("island", "섬", "We take a boat to an island in the lake.", "우리는 배를 타고 호수 안의 섬으로 가요.", "Land with water all around it", "사방이 물로 둘러싸인 땅", "호수 한가운데에도 섬이 있을 수 있어요. island의 s는 소리가 나지 않아요."),
      makeWord("nibble", "조금씩 베어 먹다", "The mice nibble the edge of a cracker.", "생쥐들이 크래커 가장자리를 조금씩 베어 먹어요.", "To take very small bites", "아주 작은 입으로 조금씩 베어 먹다", "작은 앞니로 음식 가장자리를 야금야금 먹는 모습이에요."),
      makeWord("pale", "색이 연한", "One drop of red makes the icing pale pink.", "빨간색 한 방울을 넣으니 설탕 장식이 연분홍색이 돼요.", "Light in color", "색이 짙지 않고 연한", "흰색이 많이 섞여 부드럽고 연하게 보이는 빛깔이에요."),
      makeWord("warn", "경고하다", "I warn my brother about the hot pan.", "나는 동생에게 팬이 뜨거우니 조심하라고 알려 줘요.", "To tell someone about a possible danger", "누군가에게 위험할 수 있다고 미리 알리다", "손을 데기 전에 ‘뜨거워!’ 하고 미리 알려 주는 행동이에요.")
    ]
  },
  {
    title: "Why Bears Have Short Tails", ko: "곰의 꼬리가 짧은 까닭",
    words: [
      makeWord("agree", "동의하다", "We agree that the cub needs a warm blanket.", "우리는 아기 곰에게 따뜻한 담요가 필요하다는 데 동의해요.", "To have the same opinion", "같은 생각이나 의견을 갖다", "친구의 말을 듣고 ‘나도 그렇게 생각해’라고 말할 때 써요."),
      makeWord("bare", "드러난, 덮이지 않은", "My bare feet leave prints in the mud.", "내 맨발이 진흙에 발자국을 남겨요.", "Without a covering", "무언가로 덮여 있지 않은", "양말과 신발을 벗어 발이 드러난 상태예요. 곰을 뜻하는 bear와 소리가 같아요."),
      makeWord("famous", "유명한", "The famous singer signs my red cap.", "그 유명한 가수가 내 빨간 모자에 사인해 줘요.", "Known by many people", "많은 사람에게 알려진", "처음 만난 사람들도 이름을 알아볼 정도로 널리 알려진 모습이에요."),
      makeWord("feast", "잔치 음식, 성찬", "The animals share a feast after the harvest.", "동물들이 추수를 마치고 푸짐한 잔치 음식을 나눠 먹어요.", "A large special meal", "특별한 날 차린 푸짐한 식사", "여럿이 나눠 먹을 맛있는 음식이 가득한 상을 떠올려요."),
      makeWord("gentle", "부드러운, 다정한", "The fox gives the cub a gentle pat.", "여우가 아기 곰을 부드럽게 토닥여요.", "Soft and careful rather than rough", "거칠지 않고 부드러우며 조심스러운", "아기 동물을 놀라게 하지 않으려고 살살 쓰다듬는 모습을 생각해요."),
      makeWord("hero", "영웅", "The story's hero saves a bird from the ice.", "이 이야기의 영웅은 얼음에 갇힌 새를 구해요.", "Someone admired for a brave or helpful deed", "용감하거나 남을 돕는 행동으로 존경받는 사람", "이야기 속에서 위험을 무릅쓰고 누군가를 구한 인물이에요."),
      makeWord("leader", "지도자, 이끄는 사람", "Our leader shows the group a safe path.", "우리 대장이 일행에게 안전한 길을 알려 줘요.", "A person who guides a group", "무리를 이끌어 가는 사람", "lead는 ‘이끌다’예요. 그 일을 하는 사람이 leader예요."),
      makeWord("notice", "알아차리다", "I notice fresh paw prints beside the tent.", "나는 텐트 옆에 새로 난 발자국을 발견해요.", "To become aware of something", "무언가가 있다는 것을 알아차리다", "전에는 못 봤던 작은 단서가 눈에 들어오는 순간이에요."),
      makeWord("search", "찾아보다, 수색하다", "We search the cave for the missing lantern.", "우리는 잃어버린 랜턴을 찾으려고 동굴을 샅샅이 살펴요.", "To look carefully for something", "무언가를 찾으려고 꼼꼼히 살피다", "랜턴이 어디 숨었는지 이곳저곳 들여다보는 과정이에요."),
      makeWord("weak", "힘이 약한", "The weak cub rests before it tries to climb.", "힘이 약한 아기 곰이 올라가 보기 전에 쉬어요.", "Having little strength", "힘이 거의 없는", "무거운 것을 들거나 높은 곳을 오를 힘이 부족한 상태예요.")
    ]
  },
  {
    title: "Be an Outdoor Detective",
    ko: "야외 탐정이 되어 봐요",
    words: [
      makeWord("alarm", "경보음", "A loud alarm tells us to leave the building.", "큰 경보음이 우리에게 건물 밖으로 나가라고 알려 줘요.", "A sound that warns people of danger", "사람들에게 위험을 알리는 소리", "위험을 알려 주는 소리를 들어 본 적 있나요? 화재경보를 fire alarm이라고 해요."),
      makeWord("collect", "모으다", "We collect fallen leaves for our nature book.", "우리는 자연 관찰책에 넣을 낙엽을 모아요.", "To bring things together and keep them", "물건을 한데 모아 두다", "잎을 하나씩 주워 모으면 collect leaves예요. 한곳에 모이는 모습을 떠올려요."),
      makeWord("damp", "약간 젖은", "The damp grass leaves tiny drops on my shoes.", "촉촉한 풀이 내 신발에 작은 물방울을 남겨요.", "A little wet", "조금 젖은", "아침 이슬을 머금은 풀이나 덜 마른 수건은 만지면 살짝 축축해요. 그 느낌이 damp예요."),
      makeWord("insect", "곤충", "The insect on my hand has six legs.", "내 손 위의 곤충은 다리가 여섯 개예요.", "A small animal with six legs and three main body parts", "다리가 여섯 개이고 몸이 세 부분으로 나뉘는 작은 동물", "개미와 딱정벌레의 다리를 세어 보세요. 둘 다 다리가 여섯 개인 insect예요."),
      makeWord("plant", "식물", "A small plant grows between the rocks.", "작은 식물 한 포기가 바위 사이에서 자라요.", "A living thing such as a flower, a blade of grass, or a tree", "꽃, 풀, 나무처럼 자라는 생물", "여기서 a plant는 식물 한 포기예요. plant a seed라고 하면 씨앗을 심는다는 뜻이에요."),
      makeWord("safe", "안전한", "We find a safe place away from the falling rocks.", "우리는 돌이 떨어지는 곳에서 멀리 떨어진 안전한 곳을 찾아요.", "Protected from danger", "위험으로부터 보호받는", "위험이 없는 장소는 a safe place예요. Be safe!는 ‘조심해!’라는 인사로도 써요."),
      makeWord("scatter", "흩뿌리다", "We scatter seeds across the empty garden.", "우리는 빈 정원 곳곳에 씨앗을 흩뿌려요.", "To spread things out in many directions", "여러 방향으로 퍼뜨리다", "손에 쥔 씨앗이 사방으로 퍼져 나가는 모습을 떠올려요. 여러 곳으로 흩어지게 하는 동작이에요."),
      makeWord("soil", "흙", "The carrot grows under the brown soil.", "당근은 갈색 흙 아래에서 자라요.", "The earth in which plants grow", "식물이 뿌리를 내리고 자라는 흙", "화분을 채우고 씨앗을 심는 흙이 soil이에요. 뿌리가 물을 얻는 곳을 생각해요."),
      makeWord("team", "팀, 한 조", "Our team works together to count the birds.", "우리 팀은 새를 세려고 함께 일해요.", "A group of people working or playing together", "함께 일하거나 경기하는 사람들의 모임", "같은 목표를 향해 힘을 합치면 한 팀이에요. 팀에서 함께하는 친구는 teammate예요."),
      makeWord("tool", "도구", "A shovel is a useful tool for digging holes.", "삽은 구멍을 팔 때 유용한 도구예요.", "Something you use to do a particular job", "어떤 일을 하는 데 사용하는 물건", "삽은 흙을 팔 때 쓰는 tool, 망치는 못을 박을 때 쓰는 tool이에요.")
    ]
  },
  {
    title: "Yellowstone National Park",
    ko: "옐로스톤 국립공원",
    words: [
      makeWord("dive", "물속으로 뛰어들다", "The ducks dive into the lake to find food.", "오리들은 먹이를 찾으려고 호수 속으로 뛰어들어요.", "To go headfirst into water", "머리부터 물속으로 들어가다", "물 위에서 머리가 먼저 쏙 들어가는 모습을 떠올려요. dive into the lake는 호수로 뛰어든다는 말이에요."),
      makeWord("enemy", "적", "The knight spots an enemy outside the castle.", "기사는 성 밖에서 적 한 명을 발견해요.", "Someone who fights against you", "나와 맞서 싸우는 상대", "이야기에서 주인공과 맞서 싸우는 상대가 an enemy예요. 여러 명이면 enemies라고 해요."),
      makeWord("frighten", "겁주다", "Sudden noises can frighten a sleeping fox.", "갑작스러운 소리는 잠자는 여우를 놀라게 할 수 있어요.", "To make someone feel afraid", "누군가에게 겁을 주다", "겁을 주는 쪽이 하는 행동이 frighten이에요. 겁을 먹은 여우는 frightened라고 해요."),
      makeWord("herd", "큰 초식동물의 무리", "A herd of bison crosses the grassy valley.", "들소 한 무리가 풀이 우거진 골짜기를 건너요.", "A group of animals such as cows or deer that live together", "소나 사슴처럼 함께 지내는 동물의 무리", "들소나 사슴이 함께 풀을 뜯는 모습을 떠올려요. a herd of bison은 들소 한 무리예요."),
      makeWord("pack", "늑대 등의 무리", "A pack of wolves follows tracks in the snow.", "늑대 한 무리가 눈밭의 발자국을 따라가요.", "A group of wolves or wild dogs that travels together", "함께 이동하는 늑대나 들개 무리", "늑대 무리는 a pack of wolves라고 해요. 이 문장에서는 짐을 싸는 동작과는 뜻이 달라요."),
      makeWord("prove", "증명하다", "These photos prove that a bear visited our camp.", "이 사진들은 곰이 우리 야영지에 다녀갔다는 것을 증명해요.", "To show that something is true by giving evidence", "근거를 들어 어떤 것이 사실임을 보이다", "사진이나 발자국처럼 확인할 수 있는 증거로 사실을 보여 줄 때 prove를 써요."),
      makeWord("seal", "밀봉하다", "We seal the snack bag so no crumbs fall out.", "우리는 부스러기가 떨어지지 않게 간식 봉지를 꼭 닫아요.", "To close something tightly so nothing can get in or out", "아무것도 드나들지 못하게 꼭 닫다", "봉지의 입구를 꼭 눌러 막는 동작이 seal이에요. a seal이라고 하면 동물인 물범를 가리킬 수도 있어요."),
      makeWord("smooth", "매끄러운", "The smooth stone feels like glass in my hand.", "그 매끄러운 돌은 손에 쥐면 유리처럼 느껴져요.", "Having an even surface without bumps", "울퉁불퉁한 곳 없이 표면이 고른", "손끝이 걸리지 않고 미끄러지는 돌 표면을 생각해요. 반대 느낌은 rough, ‘거친’이에요."),
      makeWord("soar", "높이 날다", "Two eagles soar above the snowy peaks.", "독수리 두 마리가 눈 덮인 봉우리 위를 높이 날아요.", "To fly high in the sky", "하늘 높이 날다", "독수리가 날개를 쭉 펴고 높은 하늘을 나는 모습이 soar예요."),
      makeWord("steady", "꾸준한, 일정한", "The drummer keeps a steady beat from start to finish.", "북을 치는 사람은 처음부터 끝까지 일정한 박자를 유지해요.", "Continuing at the same speed or rate", "같은 빠르기나 정도로 계속되는", "시계처럼 같은 간격으로 북을 두드리는 소리를 상상해요. a steady beat는 일정한 박자예요.")
    ]
  },
  {
    title: "Field Day!",
    ko: "운동회 날!",
    words: [
      makeWord("calm", "차분한", "I take a slow breath to stay calm before the race.", "나는 달리기 전에 차분함을 유지하려고 천천히 숨을 쉬어요.", "Peaceful and not worried or upset", "평온하고 걱정하거나 흥분하지 않은", "천천히 숨을 쉬며 마음이 가라앉는 느낌이에요. Stay calm은 ‘침착하게 있어’라는 뜻이에요."),
      makeWord("cheer", "응원하다", "We cheer for our friend as she runs past.", "친구가 달려 지나갈 때 우리는 그 친구를 응원해요.", "To shout encouragement to someone", "누군가에게 힘을 주는 말을 외치다", "cheer for 뒤에 응원할 대상을 붙여요. cheer for our team은 우리 팀을 응원한다는 말이에요."),
      makeWord("dawn", "동틀 무렵", "At dawn the first light appears over the track.", "동틀 무렵 달리기 트랙 너머로 첫 햇빛이 보여요.", "The time when daylight first appears", "아침에 날이 처음 밝아지는 때", "하늘이 어둡다가 처음으로 밝아지는 새벽이에요. at dawn은 ‘동틀 무렵에’예요."),
      makeWord("entire", "전체의", "The entire class joins the relay race.", "반 전체가 이어달리기에 참가해요.", "Including every part or every member", "모든 부분이나 구성원을 포함하는", "the entire class에는 한 반의 아이들이 전부 포함돼요. the whole class로 바꿔도 뜻이 비슷해요."),
      makeWord("fair", "공정한", "A fair judge uses the same rules for every runner.", "공정한 심판은 모든 달리기 선수에게 같은 규칙을 적용해요.", "Treating everyone according to the same rules", "모두에게 같은 규칙을 적용하는", "심판이 어느 한 편만 들지 않고 똑같은 기준으로 판단하면 fair해요."),
      makeWord("field", "넓은 들판, 운동장", "We play soccer on the grassy field behind school.", "우리는 학교 뒤 잔디 운동장에서 축구를 해요.", "An open area of land used for games or growing crops", "경기를 하거나 작물을 기르는 데 쓰는 탁 트인 땅", "a soccer field는 축구장이에요. 넓게 펼쳐진 땅이라는 느낌을 기억해요."),
      makeWord("harm", "해치다", "Sharp litter can harm a runner's feet.", "날카로운 쓰레기는 달리는 사람의 발을 다치게 할 수 있어요.", "To hurt or damage someone or something", "사람이나 사물을 다치게 하거나 손상시키다", "harm은 해를 입히는 행동이에요. harmful은 ‘해로운’, harmless는 ‘해롭지 않은’이에요."),
      makeWord("pain", "통증", "Mia feels a sharp pain in her ankle.", "미아는 발목에 찌르는 듯한 통증을 느껴요.", "An unpleasant feeling when part of your body hurts", "몸의 어느 부분이 아플 때 드는 괴로운 느낌", "어디가 아픈지 말할 때 pain in my knee처럼 in 뒤에 몸의 부위를 붙일 수 있어요."),
      makeWord("shiver", "추위 등으로 몸을 떨다", "I shiver in my wet shirt when the cold wind blows.", "찬 바람이 불자 젖은 셔츠를 입은 나는 몸을 떨어요.", "To shake in small quick movements, especially from cold", "특히 추위 때문에 몸을 작고 빠르게 떨다", "추운 날 어깨와 몸이 부르르 떨리는 모습을 떠올려요. 젖은 옷과 찬 바람이 단서예요."),
      makeWord("tremble", "가늘게 떨리다", "My fingers tremble with excitement as I open the prize box.", "상품 상자를 열 때 신이 나서 내 손가락이 가늘게 떨려요.", "To shake a little when you feel excited or nervous", "신이 나거나 긴장돼서 가늘게 떨리다", "기대되는 순간 손끝이 살짝 떨리는 느낌을 떠올려요. fingers와 excitement가 이 문장의 단서예요.")
    ]
  },
  {
    title: "The Wright Brothers",
    ko: "라이트 형제",
    words: [
      makeWord("board", "나무판자", "We cut a wooden board to make a shelf.", "우리는 선반을 만들려고 나무판자 한 장을 잘라요.", "A long flat piece of wood", "길고 납작한 나무 조각", "여기서는 선반을 만드는 납작한 판자예요. board a plane에서는 비행기에 탄다는 뜻이에요."),
      makeWord("curious", "호기심이 많은", "The curious child asks how wings lift a plane.", "호기심 많은 아이는 날개가 어떻게 비행기를 들어 올리는지 물어요.", "Wanting to find out or learn about something", "어떤 것을 알아내거나 배우고 싶어 하는", "‘왜 그럴까?’ 하고 알고 싶어 하는 마음이에요. curious about birds는 새가 궁금하다는 말이에요."),
      makeWord("dangerous", "위험한", "Flying a kite near power lines is dangerous.", "전선 가까이에서 연을 날리는 것은 위험해요.", "Likely to cause injury or harm", "다치거나 피해를 입을 위험이 있는", "danger는 ‘위험’이고 dangerous는 위험한 상황이나 물건을 설명해요."),
      makeWord("doubt", "의심하다", "I doubt that this paper wing can lift a brick.", "나는 이 종이 날개가 벽돌을 들어 올릴 수 있을지 의심스러워요.", "To feel unsure that something is true", "어떤 것이 사실인지 확신하지 못하다", "I doubt that 뒤에는 사실인지 미심쩍게 여기는 내용이 와요. doubt의 b는 소리 내지 않아요."),
      makeWord("eager", "몹시 하고 싶어 하는", "We are eager to test our new glider.", "우리는 새 글라이더를 몹시 시험해 보고 싶어요.", "Excited and strongly wanting to do something", "무언가를 하고 싶어 들뜨고 기대하는", "eager to 다음에 하고 싶은 행동이 와요. eager to fly는 빨리 날아 보고 싶다는 뜻이에요."),
      makeWord("fear", "두려움", "My fear of heights fades as I practice climbing.", "오르기 연습을 하면서 높은 곳에 대한 내 두려움이 줄어들어요.", "The feeling you have when you are afraid", "무서울 때 느끼는 감정", "a fear of 뒤에는 두렵게 느끼는 대상이 와요. a fear of heights는 높은 곳에 대한 두려움이에요."),
      makeWord("leap", "껑충 뛰다", "The rabbits leap over the fallen log.", "토끼들이 쓰러진 통나무를 껑충 뛰어넘어요.", "To jump high or far", "높이 또는 멀리 뛰다", "장애물을 훌쩍 뛰어넘는 큰 도약이에요. leap over는 무언가를 뛰어넘는다는 말이에요."),
      makeWord("screech", "날카롭게 끼익 소리를 내다", "The rusty brakes screech as the bike stops.", "자전거가 멈출 때 녹슨 브레이크가 끼익 소리를 내요.", "To make a loud, high, harsh sound", "크고 높고 귀에 거슬리는 소리를 내다", "브레이크에서 나는 높은 ‘끼이익’ 소리를 상상해 보세요. 새가 날카롭게 울 때도 써요."),
      makeWord("squeeze", "꽉 누르다, 짜다", "I squeeze the sponge to get the water out.", "나는 물을 빼려고 스펀지를 꽉 짜요.", "To press something firmly from the sides", "양옆에서 힘을 주어 꽉 누르다", "손가락으로 스펀지를 꾹 누르는 동작이에요. squeeze a lemon은 레몬을 짜는 거예요."),
      makeWord("village", "마을", "A narrow path leads to a small village by the river.", "좁은 길이 강가의 작은 마을로 이어져요.", "A small community of homes, usually in the countryside", "주로 시골에서 집들이 모여 있는 작은 공동체", "집들이 모여 있고 사람들이 이웃으로 지내는 작은 마을이 village예요.")
    ]
  },
  {
    title: "Margaret Heffernan Borland: Trail Blazer",
    ko: "새 길을 개척한 마거릿 헤퍼넌 볼런드",
    words: [
      makeWord("beam", "들보", "The roof rests on a thick wooden beam.", "지붕은 두꺼운 나무 들보 위에 얹혀 있어요.", "A long piece of wood or metal that supports a structure", "건물을 받쳐 주는 길고 튼튼한 목재나 금속재", "천장을 올려다볼 때 지붕을 받치며 가로로 뻗은 굵은 나무가 들보예요."),
      makeWord("carve", "깎아 새기다", "We carve a star into the soft wood.", "우리는 무른 나무에 별 모양을 새겨요.", "To cut a shape into wood or stone", "나무나 돌을 깎아 모양을 새기다", "연필로 별을 그리면 draw, 나무를 조금씩 파서 별을 새기면 carve예요."),
      makeWord("den", "동물의 굴", "The fox carries food to its den.", "여우가 자기 굴로 먹이를 가져가요.", "A wild animal's home or hiding place", "야생 동물이 살거나 숨는 곳", "여우나 곰이 몸을 숨기고 새끼를 돌보는 보금자리를 떠올려 보세요."),
      makeWord("lean", "몸을 기울이다", "We lean forward to peek inside the wagon.", "우리는 수레 안을 들여다보려고 몸을 앞으로 기울여요.", "To tilt your body in one direction", "몸을 한쪽 방향으로 기울이다", "lean forward는 몸을 앞으로, lean back은 뒤로 기울이는 동작이에요."),
      makeWord("odd", "이상한, 특이한", "An odd noise comes from the empty box.", "빈 상자에서 이상한 소리가 나요.", "Different from what you usually expect", "평소에 예상하던 것과 다른", "빈 상자에서 소리가 나면 이상하게 느껴지죠. 이때 소리를 odd라고 해요."),
      makeWord("proper", "알맞은", "Boots are the proper shoes for this muddy trail.", "이 진흙길에는 장화가 알맞은 신발이에요.", "Right for a particular purpose or situation", "어떤 목적이나 상황에 잘 맞는", "진흙길에서는 발을 보호하는 장화가 그 상황에 알맞아요. proper는 이렇게 쓰여요."),
      makeWord("scrape", "긁어 내다", "I scrape dried mud off my boot.", "나는 장화에 마른 진흙을 긁어 내요.", "To rub an edge across a surface to remove something", "가장자리로 표면을 문질러 붙은 것을 떼다", "부츠에 붙은 진흙을 도구 끝으로 밀어 떼어 내는 동작을 떠올려요."),
      makeWord("steer", "방향을 조종하다", "I steer the wagon around a rock.", "나는 바위를 피해 수레의 방향을 틀어요.", "To control which way a vehicle goes", "탈것이 가는 방향을 조종하다", "핸들을 돌려 탈것의 방향을 정하는 동작이에요. 자전거나 배에도 쓸 수 있어요."),
      makeWord("tender", "부드러운", "The cooked carrots are tender enough to cut with a fork.", "익힌 당근은 포크로 자를 만큼 부드러워요.", "Soft and easy to cut or chew", "부드러워서 쉽게 자르거나 씹을 수 있는", "음식에 쓰인 tender는 푹 익어 쉽게 씹힌다는 뜻이에요."),
      makeWord("tense", "긴장한", "I feel tense before my first riding lesson.", "나는 첫 승마 수업 전에 긴장돼요.", "Nervous and unable to relax", "떨려서 마음을 편히 놓지 못하는", "처음 말을 타기 직전 어깨에 힘이 들어가는 모습이 tense예요.")
    ]
  },
  {
    title: "A Dog with a Job",
    ko: "일하는 개",
    words: [
      makeWord("escape", "탈출하다", "The rabbit can escape through a gap in the gate.", "토끼는 문틈으로 빠져나갈 수 있어요.", "To get away from a place that holds you", "갇혀 있던 곳에서 빠져나오다", "안에 갇힌 토끼가 틈새로 쏙 빠져나오는 동작이 escape예요."),
      makeWord("honest", "정직한", "Our honest teammate tells us the true score.", "정직한 우리 팀 친구가 실제 점수를 알려 줘요.", "Telling the truth even when it is hard", "말하기 어려울 때도 사실대로 말하는", "자기 팀에 불리해도 점수를 사실대로 말하는 사람을 honest라고 해요."),
      makeWord("label", "이름표, 표시표", "The label on the bag says dog food.", "봉지에 붙은 표시표에 개 사료라고 쓰여 있어요.", "A tag that tells you what something is", "어떤 물건인지 알려 주는 표", "가방이나 병에 붙어 이름이나 내용을 알려 주는 표를 찾아보세요."),
      makeWord("modern", "현대적인", "The modern train has screens above every door.", "그 현대적인 기차에는 문마다 위쪽에 화면이 있어요.", "Using the styles or technology of today", "오늘날의 방식이나 기술을 사용하는", "옛 증기 기관차와 요즘의 전동차를 떠올려요. 요즘 방식이나 기술을 나타낼 때 modern을 써요."),
      makeWord("object", "물건, 물체", "The dog finds a round object under the chair.", "개가 의자 아래에서 둥근 물건을 찾아요.", "A thing that you can see or touch", "눈으로 보거나 손으로 만질 수 있는 것", "무엇인지 아직 이름을 모를 때도 만질 수 있는 물체라면 object라고 부를 수 있어요."),
      makeWord("pitch", "던지다", "I pitch the ball to my friend at home plate.", "나는 홈플레이트에 있는 친구에게 공을 던져요.", "To throw a ball, especially in baseball", "특히 야구에서 공을 던지다", "야구 경기에서 투수가 타자 쪽으로 공을 던지는 동작이 pitch예요."),
      makeWord("select", "고르다", "We select one puppy from the three pictures.", "우리는 사진 세 장 중에서 강아지 한 마리를 골라요.", "To choose one from several possibilities", "여러 가지 중에서 하나를 고르다", "여러 후보 중 마음에 드는 하나를 선택하는 동작이에요. choose와 비슷해요."),
      makeWord("sniff", "킁킁 냄새를 맡다", "Dogs sniff the grass near the missing glove.", "개들이 잃어버린 장갑 근처의 풀 냄새를 킁킁 맡아요.", "To take short breaths through your nose to smell something", "냄새를 맡으려고 코로 짧게 숨을 들이마시다", "탐지견이 코를 바닥에 가까이 대고 킁킁거리는 모습을 떠올려요."),
      makeWord("stable", "마구간", "We lead the pony into the stable for the night.", "우리는 조랑말이 밤을 보내도록 마구간으로 데려가요.", "A building where horses are kept", "말을 기르는 건물", "여기서는 조랑말이 들어가는 장소를 뜻해요. 말이 쉬고 먹이를 먹는 건물이에요."),
      makeWord("steep", "가파른", "The steep path climbs sharply up the mountain.", "가파른 길이 산 위로 급하게 솟아올라요.", "Rising or dropping at a sharp angle", "경사가 급하게 오르거나 내려가는", "완만한 길보다 훨씬 숨이 찬 오르막길을 떠올려요. 길의 기울기를 말해요.")
    ]
  },
  {
    title: "Goldilocks and the Bear Family",
    ko: "골디락스와 곰 가족",
    words: [
      makeWord("accept", "받다, 수락하다", "I accept a basket of berries from the bear.", "나는 곰이 건네는 산딸기 바구니를 받아요.", "To take something that someone offers you", "누군가 건네는 것을 받다", "곰이 내민 바구니를 두 손으로 받는 모습이에요. 초대나 제안을 받아들일 때도 써요."),
      makeWord("address", "주소", "I write my address on the envelope.", "나는 봉투에 내 주소를 써요.", "The details that tell where a home or building is", "집이나 건물이 어디 있는지 알려 주는 정보", "편지가 집을 찾아가려면 거리 이름과 집 번호 같은 주소가 필요해요."),
      makeWord("difficult", "어려운", "The last puzzle is too difficult for the little bear.", "마지막 퍼즐은 아기 곰에게 너무 어려워요.", "Needing a lot of effort or skill to do", "해내려면 노력이나 솜씨가 많이 필요한", "금방 풀 수 있는 문제는 easy, 여러 번 생각해야 풀리는 문제는 difficult예요."),
      makeWord("excuse", "변명, 이유", "The sleepy bear gives an excuse for being late.", "졸린 곰이 늦은 이유를 대요.", "A reason someone gives to explain a mistake", "실수한 까닭을 설명하려고 대는 이유", "an excuse처럼 앞에 an이 붙으면 이 문장에서는 ‘변명이나 이유’라는 명사예요."),
      makeWord("expert", "전문가", "We ask a bear expert about the tracks.", "우리는 곰 전문가에게 그 발자국에 대해 물어요.", "Someone who knows a great deal about one subject", "한 분야에 대해 아주 잘 아는 사람", "곰의 습성과 발자국을 깊이 공부한 사람은 곰 분야의 expert예요."),
      makeWord("hollow", "속이 빈", "A squirrel keeps nuts inside a hollow log.", "다람쥐가 속이 빈 통나무 안에 견과를 보관해요.", "Having an empty space inside", "안쪽에 빈 공간이 있는", "겉으로는 통나무처럼 보여도 안에 견과를 넣을 빈 공간이 있으면 hollow예요."),
      makeWord("relax", "긴장을 풀고 쉬다", "After our hike, we relax beside the fire.", "우리는 산길을 걷고 난 뒤 모닥불 옆에서 편히 쉬어요.", "To rest and let go of worry or tension", "걱정이나 긴장을 풀고 편히 쉬다", "긴장했던 어깨에 힘을 빼고 편안하게 쉬는 모습을 떠올려요."),
      makeWord("section", "부분, 구역", "The map has a green section for the forest.", "지도에는 숲을 나타내는 초록색 구역이 있어요.", "One of the parts that something is divided into", "전체를 나누었을 때 생기는 한 부분", "지도를 색깔별로 나누면 각각의 구역이 지도 전체의 한 section이에요."),
      makeWord("stamp", "우표", "I stick a stamp on my letter to the bears.", "나는 곰들에게 보낼 편지에 우표를 붙여요.", "A small paper sign that shows postage has been paid", "우편 요금을 냈다는 표시로 붙이는 작은 종이", "편지 봉투에 붙이는 작은 종이를 가리켜요. ‘우표 한 장’은 a stamp예요."),
      makeWord("whole", "전체의, 온전한", "The whole family fits around one table.", "온 가족이 식탁 하나에 둘러앉을 수 있어요.", "Including every part or member", "모든 부분이나 구성원을 빠짐없이 포함하는", "the whole family에는 가족 구성원이 한 사람도 빠지지 않아요.")
    ]
  },
  {
    title: "One Great Way to Travel",
    ko: "멋진 여행 방법 한 가지",
    words: [
      makeWord("admire", "존경하다", "We admire the pilot for helping others.", "우리는 다른 사람을 돕는 그 조종사를 존경해요.", "To think highly of someone for a good quality", "좋은 점을 보고 누군가를 훌륭하게 여기다", "어떤 사람을 본받고 싶을 만큼 훌륭하게 여길 때 admire를 써요."),
      makeWord("attach", "붙이다, 달다", "I attach a name tag to my suitcase.", "나는 여행 가방에 이름표를 달아요.", "To join one thing to another", "한 물건을 다른 물건에 붙이거나 연결하다", "attach A to B는 A를 B에 붙인다는 뜻이에요. 가방에 달린 이름표를 떠올려요."),
      makeWord("handle", "손잡이", "I pull the suitcase by its handle.", "나는 손잡이를 잡고 여행 가방을 끌어요.", "The part of an object made for holding it", "물건을 손으로 잡도록 만든 부분", "여행 가방을 끌 때 손으로 쥐는 부분을 찾아보세요."),
      makeWord("major", "주요한, 중요한", "The train stops in three major cities.", "기차는 주요 도시 세 곳에 정차해요.", "Especially important or large", "특히 중요하거나 규모가 큰", "노선의 중심이 되는 큰 도시를 major city라고 부를 수 있어요."),
      makeWord("passenger", "승객", "Each passenger shows a ticket before boarding.", "승객들은 각자 타기 전에 표를 보여 줘요.", "A person who rides in a vehicle while someone else drives", "다른 사람이 운전하는 탈것에 타고 가는 사람", "버스를 모는 사람은 driver, 버스에 타고 이동하는 사람은 passenger예요."),
      makeWord("prepare", "준비하다", "We prepare for our trip by packing warm socks.", "우리는 따뜻한 양말을 챙기며 여행을 준비해요.", "To get ready for something", "앞으로 할 일을 위해 미리 준비하다", "prepare for a trip은 여행을 떠날 수 있게 미리 챙긴다는 뜻이에요."),
      makeWord("separate", "나누다, 분리하다", "We separate wet towels from dry clothes.", "우리는 젖은 수건과 마른 옷을 나눠 놓아요.", "To put things apart or into different groups", "물건을 서로 떼거나 다른 무리로 나누다", "젖은 것과 마른 것을 다른 가방에 넣는 동작이에요. separate A from B로 써요."),
      makeWord("similar", "비슷한", "Our backpacks look similar, but mine is smaller.", "우리 배낭들은 비슷해 보이지만 내 것이 더 작아요.", "Alike in some ways", "몇 가지 점에서 서로 닮은", "크기는 달라도 색깔이나 모양이 닮았으면 similar라고 할 수 있어요."),
      makeWord("slender", "가느다란", "A slender pole holds the little flag.", "가느다란 장대가 작은 깃발을 받치고 있어요.", "Long and narrow in shape", "모양이 길고 가는", "깃발을 받치는 길고 가는 막대를 떠올려 보세요. slender는 가느다란 모양을 나타내요."),
      makeWord("task", "맡은 일, 과제", "My task is to count the life jackets.", "내가 맡은 일은 구명조끼의 수를 세는 거예요.", "A piece of work that needs to be done", "해내야 하는 한 가지 일", "여행 준비를 나눠 맡을 때 내가 책임지고 해야 하는 일 하나가 내 task예요.")
    ]
  }
];
