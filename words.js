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
  }
];
