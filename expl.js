/* 왕초보 해설 데이터
   EXPL: [문제 텍스트에 포함된 문구, { q: 질문/지문 뜻, m: 모범 답안 뜻, e: 해설, v: 핵심 표현 [영어, 뜻] }]
   Part 2는 'scene:장면이름' 으로 찾음 */

const PART_GUIDE = {
  1: "파트 1은 화면에 나온 영어 지문을 소리 내어 읽는 파트예요. 45초 동안 준비하고, 45초 동안 읽어요. 쉼표, 마침표, and, or 앞에서는 잠깐 끊어 읽고, the 뒤에 모음으로 시작하는 단어가 오면 '디'라고 읽어요. 빨리 읽는 것보다 또박또박 읽는 게 훨씬 중요해요.",
  2: "파트 2는 사진을 보고 묘사하는 파트예요. 45초 동안 준비하고, 30초 동안 말해요. 순서는 네 단계예요. 첫째, This picture was taken in 장소. 둘째, On the left side 같은 위치 표현 뒤에 사람 모습과 행동을, is 동사 ing 로 말해요. 셋째, In the background, there are 뒤에 배경 물건. 넷째, Overall, it looks calm and peaceful 로 마무리해요.",
  3: "파트 3은 전화 설문에 답하는 파트예요. 5번과 6번은 15초, 7번은 30초 동안 답해요. 5번과 6번은 질문 문장을 그대로 바꿔서 짧게 답하면 돼요. 7번은 I'd say 로 입장을 말하고, Most of all, it's 이유, So 근거, Also, it's 이유, So 근거, 마지막에 Therefore 로 정리해요.",
  4: "파트 4는 일정표를 보고 전화 질문에 답하는 파트예요. 표를 45초 동안 먼저 읽어요. 8번은 주로 날짜, 장소, 시작 시간을 묻기 때문에 It will be held on 날짜 at 장소 로 답해요. 9번은 질문하는 사람이 틀린 정보를 말하는 함정이라서 Actually 로 시작해서 바로잡아요. 10번은 질문을 두 번 읽어주고, Sure, let me check 다음에 First, Second 로 해당 항목을 전부 말해요.",
  5: "파트 5는 내 의견을 말하는 파트예요. 45초 동안 준비하고, 60초 동안 말해요. I agree 또는 I disagree 로 시작하고, Let me explain why I think this way 라고 말해요. 그다음 Most of all 로 이유, From my experience 로 내 경험, 마지막에 Therefore, I think it is a good idea 로 끝내요. 이유는 배움, 보너스, 정신건강, 환경, 업무 다섯 가지 템플릿 중 하나를 골라 쓰면 거의 다 풀려요."
};

const TOPIC_KO = {
  "going to the movies": "영화 보러 가기", "exercise": "운동", "parks": "공원",
  "smartphones": "스마트폰", "restaurants": "식당", "online shopping": "온라인 쇼핑"
};

const EXPL = [
/* ---------- Part 1 ---------- */
["Riverside Community", {
  q: "리버사이드 주민센터 월간 소식지에 오신 것을 환영합니다. 이번 달에는 요리, 사진, 요가 새 강좌를 엽니다. 모든 강좌는 평일 저녁에 열리고, 지금 웹사이트에서 등록할 수 있습니다. 궁금한 점은 안내 데스크에 전화하거나 본관 사무실에 들러 주세요.",
  e: "cooking, photography, and yoga 처럼 세 개를 나열할 때는 앞의 두 개는 끝을 올리고, 마지막 yoga는 내려 읽어요. photography는 두 번째 음절 tog에 힘을 줘서 포타그래피처럼 읽어요. 쉼표마다 짧게 끊으세요.",
  v: [["registration","등록"],["weekday evenings","평일 저녁"],["front desk","안내 데스크"],["stop by","잠깐 들르다"]] }],
["Attention, passengers", {
  q: "승객 여러분께 알립니다. 센트럴역행 열차가 폭우로 약 15분 지연됩니다. 불편을 드려 죄송합니다. 기다리시는 동안 2층의 커피숍, 서점, 대기실을 이용하실 수 있습니다. 기다려 주셔서 감사합니다.",
  e: "the inconvenience는 the 뒤에 모음 i가 와서 디 인컨비니언스라고 읽어요. fifteen은 뒤쪽 teen에 힘을 줘요. Attention, passengers 다음에는 확실히 한 번 끊으세요.",
  v: [["delayed","지연된"],["due to","~때문에"],["apologize for","~에 대해 사과하다"],["patience","기다려 줌, 인내"]] }],
["Green Market", {
  q: "그린마켓에서 쇼핑해 주셔서 감사합니다. 오늘 하루만 모든 신선 과일, 채소, 유제품이 20퍼센트 할인됩니다. 입구 근처의 새 베이커리 코너도 꼭 들러 보세요. 저희 매장은 오늘 밤 9시에 문을 닫으니, 계산대로 물건을 가져와 주세요.",
  e: "fruits, vegetables, products 의 복수 s 소리를 꼭 살려요. the entrance는 the 뒤가 모음 e라서 디 엔트런스. Don't forget의 t는 약하게 이어서 돈포겟처럼 읽어도 돼요.",
  v: [["dairy products","유제품"],["entrance","입구"],["checkout counter","계산대"],["twenty percent off","20퍼센트 할인"]] }],
["Business Today", {
  q: "안녕하세요, 비즈니스 투데이에 오신 것을 환영합니다. 오늘 밤 방송에서는 지역 사업가 세 분과 마케팅, 고객 서비스, 온라인 판매에 대해 이야기합니다. 이후에는 작은 사업을 시작할 때 도움이 되는 팁을 알려드립니다. 잠시 광고 후에도 함께해 주세요.",
  e: "marketing, customer service, and online sales 세 개 나열 억양을 지키세요. owners, sales, tips 의 s 소리도 살려요. we'll 은 위일처럼 짧게 읽어요.",
  v: [["local business owners","지역 사업가들"],["customer service","고객 서비스"],["helpful tips","유용한 팁"],["short break","짧은 휴식, 광고"]] }],
["City History Museum", {
  q: "시립 역사박물관에 오신 것을 환영합니다. 박물관은 오전 10시부터 오후 6시까지 엽니다. 1층에서는 우리 도시 초기의 오래된 사진, 지도, 도구를 볼 수 있습니다. 가이드 투어는 안내 데스크에서 매시간 시작합니다. 특별 전시관 안에서는 사진을 찍지 마세요.",
  e: "the early days 는 디 얼리 데이즈, the information desk 도 디 인포메이션이에요. 하지만 the City, the first floor 는 자음이라 더. hour는 h가 소리 나지 않아서 아워라고 읽어요.",
  v: [["guided tours","가이드 투어"],["every hour","매시간"],["exhibit hall","전시관"],["tools","도구"]] }],
["weekend weather", {
  q: "주말 날씨입니다. 토요일은 맑고 따뜻하며 최고 기온은 25도입니다. 하지만 일요일 오후에는 강한 바람과 폭우가 예상됩니다. 소풍, 등산, 야외 행사를 계획 중이라면 토요일이 더 좋은 선택입니다.",
  e: "However 뒤에서 꼭 끊으세요. a picnic, a hike, or an outdoor event 는 나열 억양으로 읽고, an outdoor 는 이어서 어나웃도어처럼 읽어요. the afternoon 은 디 애프터눈.",
  v: [["weather report","날씨 예보"],["expected","예상되는"],["strong winds","강한 바람"],["outdoor event","야외 행사"]] }],

/* ---------- Part 2 ---------- */
["scene:cafe", {
  q: "장면은 카페예요. 왼쪽에 수염 난 남자가 커피를 마시며 신문을 읽고 있어요. 가운데에 긴 머리 여자가 노트북으로 일하고 있어요. 오른쪽에는 흰 모자를 쓴 남자가 카운터 뒤에 서 있어요. 뒤쪽 선반에는 책과 화분이 있어요.",
  m: "이 사진은 카페에서 찍혔습니다. 왼쪽에는 수염 난 남자가 커피를 마시면서 신문을 읽고 있습니다. 가운데에는 긴 머리 여자가 노트북으로 일하고 있습니다. 오른쪽에는 흰 모자를 쓴 남자가 카운터 뒤에 서 있습니다. 배경에는 선반 위의 책과 화분이 있습니다. 전체적으로 차분하고 평화로워 보입니다.",
  e: "노트의 4단계 그대로예요. 장소, 위치별 사람의 모습과 행동, 배경, 분위기 순서. 사람이 두 가지를 동시에 하면 while 동사ing 를 써요. 여기서는 reading a newspaper while drinking coffee.",
  v: [["with a beard","수염이 있는"],["while drinking coffee","커피를 마시면서"],["behind the counter","카운터 뒤에"],["shelves","선반들"]] }],
["scene:park", {
  q: "장면은 공원이에요. 왼쪽에 짧은 머리 여자가 개를 산책시키고 있어요. 가운데에 아이 둘이 축구공을 가지고 놀고 있어요. 오른쪽에는 할아버지가 벤치에 앉아 있어요. 뒤에는 큰 나무가 많아요.",
  m: "이 사진은 공원에서 찍혔습니다. 왼쪽에는 짧은 머리 여자가 개를 산책시키고 있습니다. 가운데에는 아이 두 명이 축구공을 가지고 놀고 있습니다. 오른쪽에는 노인이 벤치에 앉아 있습니다. 배경에는 키 큰 나무가 많습니다. 전체적으로 차분하고 평화로워 보입니다.",
  e: "사람이 여럿이면 two children are playing 처럼 숫자와 are 를 써요. many people 은 다섯 명 이상일 때만 써요. walking her dog 은 개를 산책시킨다는 뜻으로 자주 나와요.",
  v: [["walking her dog","개를 산책시키는"],["playing with a soccer ball","축구공을 가지고 노는"],["sitting on a bench","벤치에 앉아 있는"],["calm and peaceful","차분하고 평화로운"]] }],
["scene:office", {
  q: "장면은 사무실이에요. 왼쪽에 정장 입은 남자가 차트가 있는 화면 앞에서 발표하고 있어요. 가운데와 오른쪽에 두 사람이 테이블에 앉아 노트북을 보고 있어요. 커피잔과 화분도 있어요.",
  m: "이 사진은 사무실에서 찍혔습니다. 왼쪽에는 정장을 입은 남자가 발표를 하고 있습니다. 가운데와 오른쪽에는 두 사람이 테이블에 앉아 노트북을 보고 있습니다. 배경에는 차트가 있는 큰 화면이 있습니다. 전체적으로 바빠 보입니다.",
  e: "giving a presentation 발표하다, giving a speech 연설하다는 노트의 행동 표현이에요. 옷은 wearing a suit 처럼 wearing 뒤에 붙여요. 두 사람을 묶어서 한 문장으로 말하면 시간이 절약돼요.",
  v: [["wearing a suit","정장을 입은"],["giving a presentation","발표하는"],["looking at their laptops","노트북을 보는"],["chart","차트, 도표"]] }],
["scene:kitchen", {
  q: "장면은 주방이에요. 왼쪽에 흰 모자를 쓴 여자가 프라이팬으로 요리하고 있어요. 오른쪽에 짧은 머리 남자가 당근을 썰고 있어요. 위쪽에 수납장들이 있고, 오른쪽 위에 창문이 있어요.",
  m: "이 사진은 주방에서 찍혔습니다. 왼쪽에는 흰 모자를 쓴 여자가 팬에 무언가를 요리하고 있습니다. 오른쪽에는 짧은 머리 남자가 당근을 썰고 있습니다. 배경에는 수납장이 많고 창문이 하나 있습니다. 전체적으로 바쁘지만 평화로워 보입니다.",
  e: "무엇을 요리하는지 모르면 cooking something 이라고 하면 돼요. cutting 자르다, cabinets 수납장은 노트 단어장에 있던 표현이에요.",
  v: [["cooking something in a pan","팬에 무언가를 요리하는"],["cutting some carrots","당근을 써는"],["cabinets","수납장"],["busy but peaceful","바쁘지만 평화로운"]] }],
["scene:street", {
  q: "장면은 거리예요. 왼쪽에 남자가 인도를 걷고 있어요. 가운데에 헬멧 쓴 사람이 자전거를 타고 있어요. 오른쪽에 여자가 가방을 들고 걷고 있어요. 뒤에는 높은 건물들과 나무가 있고, 도로에 택시가 있어요.",
  m: "이 사진은 거리에서 찍혔습니다. 왼쪽에는 남자가 인도를 걷고 있습니다. 가운데에는 헬멧을 쓴 사람이 자전거를 타고 있습니다. 오른쪽에는 여자가 가방을 든 채 걷고 있습니다. 배경에는 높은 건물이 많고 나무가 한 그루 있습니다. 전체적으로 바빠 보입니다.",
  e: "거리는 on a street, 실내는 in an office 처럼 전치사가 달라요. riding a bicycle 자전거를 타다, walking while holding a bag 처럼 while 로 두 동작을 묶어요.",
  v: [["on the sidewalk","인도에서"],["riding a bicycle","자전거를 타는"],["wearing a helmet","헬멧을 쓴"],["tall buildings","높은 건물들"]] }],
["scene:market", {
  q: "장면은 야외 시장이에요. 왼쪽에 모자 쓴 남자가 사과, 오렌지, 바나나를 팔고 있어요. 오른쪽에 여자가 쇼핑백을 들고 과일을 보고 있어요. 옆에 쇼핑카트가 있고, 뒤에 나무가 있어요.",
  m: "이 사진은 야외 시장에서 찍혔습니다. 왼쪽에는 모자를 쓴 남자가 과일을 팔고 있습니다. 테이블 위에 사과와 오렌지가 많이 있습니다. 오른쪽에는 여자가 과일을 보면서 쇼핑백을 들고 있습니다. 배경에는 쇼핑카트와 나무 몇 그루가 있습니다. 전체적으로 바빠 보입니다.",
  e: "물건은 there are many apples on the table 처럼 there be 구문으로 말해요. 시장은 at an outdoor market. holding a shopping bag while looking at the fruits 로 두 동작을 한 번에 말했어요.",
  v: [["outdoor market","야외 시장"],["selling fruits","과일을 파는"],["holding a shopping bag","쇼핑백을 든"],["shopping cart","쇼핑카트"]] }],

/* ---------- Part 3 ---------- */
["go to the movies, and who", {
  q: "얼마나 자주 영화관에 가고, 보통 누구와 가나요?",
  m: "한 달에 한 번 정도 영화관에 가고, 보통 친구들과 갑니다.",
  e: "질문이 두 개, 얼마나 자주와 누구와, 라서 둘 다 답해야 해요. 빈도는 once a month, 누구와는 with my friends. 질문의 go to the movies 를 그대로 가져다 쓰면 쉬워요.",
  v: [["once a month","한 달에 한 번"],["go to the movies","영화 보러 가다"]] }],
["nearest movie theater", {
  q: "집에서 가장 가까운 영화관까지 얼마나 먼가요?",
  m: "집에서 버스로 10분 정도 걸립니다.",
  e: "How far 거리 질문은 노트 공식, It's about 10 minutes from my home, 하나로 끝나요. by bus 버스로, on foot 걸어서 를 붙이면 더 자연스러워요.",
  v: [["by bus","버스로"],["on foot","걸어서"],["the nearest","가장 가까운"]] }],
["watching movies at a theater", {
  q: "영화관에서 보는 것과 집에서 보는 것 중 어느 쪽을 더 좋아하나요? 왜죠?",
  m: "저는 집에서 영화 보는 걸 더 좋아합니다. 무엇보다 아주 편리합니다. 그래서 원할 때 언제든 볼 수 있습니다. 또한 아주 편안합니다. 그래서 소파에 누워서 볼 수 있어서 기분이 훨씬 좋습니다. 그러므로 저는 집에서 영화 보는 걸 더 좋아합니다.",
  e: "7번 공식 그대로예요. I'd say 로 입장, Most of all it's very convenient 로 이유 하나, So 로 근거, Also it's very comfortable 로 이유 둘, So 로 근거, Therefore 로 정리. 이유 단어는 노트 표의 convenient, comfortable 을 골랐어요.",
  v: [["convenient","편리한"],["comfortable","편안한"],["anytime I want","원할 때 언제든"]] }],
["last time you exercised", {
  q: "마지막으로 운동한 게 언제였고, 무엇을 했나요?",
  m: "마지막으로 운동한 건 어제였습니다. 집 근처 공원에서 조깅을 했습니다.",
  e: "When was the last time 질문은 과거형으로 답해요. 노트 공식은 I 동사 yesterday. 운동은 went jogging, went swimming 처럼 went 동사ing 를 쓰면 쉬워요.",
  v: [["the last time","마지막으로 ~한 때"],["went jogging","조깅하러 갔다"],["near my home","집 근처"]] }],
["usually exercise", {
  q: "보통 어디서 운동하고, 얼마나 오래 하나요?",
  m: "보통 집 근처 헬스장에서 운동합니다. 한 시간 정도 운동합니다.",
  e: "장소는 at a gym, 기간은 for about an hour. 노트의 거주기간 for 공식과 같은 원리예요.",
  v: [["gym","헬스장"],["for about an hour","한 시간쯤"]] }],
["exercising alone", {
  q: "혼자 운동하는 것과 친구들과 운동하는 것 중 어느 쪽을 더 좋아하나요? 왜죠?",
  m: "저는 친구들과 운동하는 걸 더 좋아합니다. 무엇보다 아주 재밌습니다. 그래서 친구들과 함께 즐길 수 있습니다. 또한 아주 효과적입니다. 그래서 서로 동기부여가 되어 더 좋은 결과를 얻을 수 있습니다. 그러므로 저는 친구들과 운동하는 걸 더 좋아합니다.",
  e: "노트 표에서 fun 다음에 I can enjoy it with my friends, effective 다음에 I can get better results 를 그대로 가져왔어요. 혼자가 좋다고 하면 노트의 I can focus better when I'm alone 을 쓰면 돼요.",
  v: [["effective","효과적인"],["get better results","더 좋은 결과를 얻다"],["motivate each other","서로 동기부여하다"]] }],
["visit a park", {
  q: "공원에 얼마나 자주 가고, 거기서 보통 무엇을 하나요?",
  m: "일주일에 두 번 정도 공원에 가고, 보통 산책을 합니다.",
  e: "once 한 번, twice 두 번, 세 번부터는 three times a week. 무엇을 하는지는 I usually take a walk 처럼 usually 를 넣어요.",
  v: [["twice a week","일주일에 두 번"],["take a walk","산책하다"]] }],
["nearest park", {
  q: "집에서 가장 가까운 공원까지 얼마나 먼가요?",
  m: "집에서 걸어서 5분 정도라서 아주 자주 갑니다.",
  e: "It's about 시간 from my home 공식에 so 문장을 하나 붙이면 15초를 알차게 채울 수 있어요.",
  v: [["on foot","걸어서"],["very often","아주 자주"]] }],
["improved in the parks", {
  q: "동네 공원에서 무엇이 개선되면 좋겠나요? 왜죠?",
  m: "동네 공원에 벤치가 더 많았으면 좋겠습니다. 무엇보다 벤치가 아주 낡아서 새것이 필요합니다. 또한 벤치가 더 많다면 더 편리할 겁니다. 그래서 사람들이 편하게 쉴 수 있습니다. 그러므로 공원에 벤치가 더 있어야 한다고 생각합니다.",
  e: "개선 질문은 노트의 보충 문장 두 개를 쓰면 돼요. 낡은 시설에는 they are old so we need new ones, 추가에는 if we had more 무엇 here, it would be more convenient.",
  v: [["improved","개선된"],["benches","벤치들"],["if we had more","더 있다면"]] }],
["hours a day", {
  q: "하루에 스마트폰을 몇 시간 쓰고, 보통 무엇에 쓰나요?",
  m: "하루에 다섯 시간 정도 쓰고, 보통 영상 보는 데 씁니다.",
  e: "How many hours 에는 about 숫자 hours, 무엇에 쓰는지는 use it for 동사ing 로 답해요.",
  v: [["a day","하루에"],["use it for","~하는 데 쓰다"]] }],
["bought a new smartphone", {
  q: "마지막으로 새 스마트폰을 산 게 언제인가요?",
  m: "마지막으로 새 스마트폰을 산 건 작년이었습니다. 집 근처 매장에서 샀습니다.",
  e: "과거 질문이라 bought, was 처럼 과거형으로 답해요. 시점 last year 뒤에 장소 한 문장을 붙여서 시간을 채웠어요.",
  v: [["last year","작년"],["bought","샀다, buy의 과거"]] }],
["children to have their own", {
  q: "아이들이 자기 스마트폰을 갖는 게 좋은 생각이라고 보나요? 왜 그런가요?",
  m: "좋은 생각이 아니라고 봅니다. 무엇보다 학교 공부에 집중을 못 합니다. 그래서 성적이 떨어질 수 있습니다. 또한 건강에 좋지 않습니다. 그래서 눈에 문제가 생길 수 있습니다. 그러므로 아이들이 자기 스마트폰을 가지면 안 된다고 생각합니다.",
  e: "반대 입장은 I don't think 로 시작해요. 노트의 방해 문장, they can't focus on school or work, 를 이유로 썼어요.",
  v: [["can't focus on","~에 집중할 수 없다"],["grades","성적"],["eye problems","눈 문제"]] }],
["eat at a restaurant", {
  q: "얼마나 자주 외식하고, 보통 누구와 가나요?",
  m: "일주일에 두 번 정도 외식하고, 보통 가족과 갑니다.",
  e: "빈도와 누구와, 두 질문에 모두 답해요. with my family 나 with my friends 중 하나로 정해 두면 편해요.",
  v: [["eat at a restaurant","외식하다"],["with my family","가족과"]] }],
["kind of food", {
  q: "식당에 가면 보통 어떤 음식을 먹나요?",
  m: "보통 한식을 먹는데, 아주 건강하고 맛있기 때문입니다.",
  e: "I usually eat 음식, 뒤에 because 이유 한 마디. 15초는 두 문장이면 충분해요.",
  v: [["Korean food","한식"],["delicious","맛있는"],["healthy","건강한"]] }],
["choosing a restaurant", {
  q: "식당을 고를 때 가격과 맛 중 무엇이 더 중요한가요? 왜죠?",
  m: "맛이 더 중요합니다. 무엇보다 아주 즐겁습니다. 그래서 친구들과 좋은 시간을 보낼 수 있습니다. 또한 의미가 있습니다. 그래서 긴 하루 끝에 기분이 훨씬 좋아집니다. 그러므로 맛이 더 중요하다고 생각합니다.",
  e: "노트 표의 enjoyable 다음에 We will have a great time together, 그리고 I can feel much better 를 근거로 썼어요. 가격을 고르면 It can save a lot of money 를 쓰면 돼요.",
  v: [["enjoyable","즐거운"],["have a great time","좋은 시간을 보내다"],["feel much better","기분이 훨씬 나아지다"]] }],
["shop online, and", {
  q: "온라인 쇼핑을 얼마나 자주 하고, 보통 무엇을 사나요?",
  m: "일주일에 한 번 정도 온라인 쇼핑을 하고, 보통 옷을 삽니다.",
  e: "shop online 을 그대로 받아서 I shop online about once a week. 무엇을 사는지는 I usually buy 물건.",
  v: [["shop online","온라인 쇼핑하다"],["clothes","옷"]] }],
["get information about products", {
  q: "물건을 사기 전에 보통 어디서 제품 정보를 얻나요?",
  m: "보통 온라인 후기와 영상에서 정보를 얻습니다.",
  e: "get information from 출처 로 답해요. reviews 후기, videos 영상, friends 친구.",
  v: [["get information from","~에서 정보를 얻다"],["online reviews","온라인 후기"]] }],
["advantages of shopping online", {
  q: "매장 쇼핑에 비해 온라인 쇼핑의 장점은 무엇인가요?",
  m: "온라인 쇼핑은 아주 편리합니다. 무엇보다 시간을 많이 아낄 수 있습니다. 그래서 매장에 갈 필요가 없습니다. 또한 아주 효율적입니다. 그래서 가격을 쉽게 비교하고 돈을 아낄 수 있습니다. 그러므로 저는 온라인 쇼핑을 더 좋아합니다.",
  e: "장점 질문에도 7번 공식이 그대로 통해요. convenient, efficient, It can save a lot of time 은 노트 표 첫 줄이에요.",
  v: [["advantages","장점"],["save a lot of time","시간을 많이 아끼다"],["compare prices","가격을 비교하다"]] }],

/* ---------- Part 4 ---------- */
["workshop be held", {
  q: "워크숍은 어디서 열리고, 몇 시에 시작하나요?",
  m: "워크숍은 3월 14일 그랜드호텔 B룸에서 열립니다. 오전 9시 등록으로 시작합니다.",
  e: "표 맨 위 제목 줄에 날짜와 장소가 있어요. It will be held on 날짜 at 장소 공식, 시작 시간은 표 첫 줄을 보면 돼요.",
  v: [["will be held","열릴 것이다"],["registration","등록"]] }],
["lunch will be served", {
  q: "점심이 12시부터 제공된다고 들었는데, 맞나요?",
  m: "사실, 죄송하지만 잘못 알고 계십니다. 점심은 11시 30분부터 12시 30분까지 제공됩니다. 혼동 없도록 참고해 주세요.",
  e: "9번은 거의 항상 질문하는 사람이 틀린 정보를 말하는 함정이에요. Actually 로 시작해서 표의 정확한 시간을 from 시작 to 끝 으로 말해요.",
  v: [["wrong information","잘못된 정보"],["served","제공되는"],["avoid any confusion","혼동을 피하다"]] }],
["sessions led by Lisa", {
  q: "리사 박이 진행하는 세션을 모두 알려줄 수 있나요?",
  m: "네, 확인해 볼게요. 리사 박이 진행하는 세션은 두 개입니다. 첫째, 소셜미디어 트렌드 강의가 오전 9시 30분에 있습니다. 둘째, 고객 데이터 분석 발표가 오후 1시에 열립니다.",
  e: "10번은 표에서 조건에 맞는 줄을 전부 찾아서 First, Second 로 말해요. 표에 Lisa Park 이 두 번 나오죠. is scheduled at 과 will be held at 을 번갈아 쓰면 덜 반복돼요.",
  v: [["led by","~가 진행하는"],["is scheduled at","~시에 예정되어 있다"],["lecture","강의"]] }],
["date are the interviews", {
  q: "면접은 며칠이고, 어디서 하나요?",
  m: "면접은 4월 8일 금요일 302호에서 열립니다. 첫 면접은 오전 10시에 시작합니다.",
  e: "날짜는 on Friday, April 8th, 방은 in Room 302. 첫 시작 시간까지 붙이면 15초가 깔끔하게 채워져요.",
  v: [["take place","열리다"],["interview","면접"]] }],
["meeting James Lee", {
  q: "제임스 리를 11시에 만나는 걸로 아는데, 맞나요?",
  m: "사실, 죄송하지만 웹 개발자 지원자 제임스 리의 면접은 취소되었습니다. 혼동 없도록 참고해 주세요.",
  e: "표에 canceled, 취소 표시가 있으면 9번 함정 단골이에요. has been canceled, 취소되었다를 외워 두세요.",
  v: [["has been canceled","취소되었다"],["applied for","~에 지원했다"],["position","직무, 자리"]] }],
["graphic designer position", {
  q: "그래픽 디자이너 직무 지원자들의 정보를 전부 알려줄 수 있나요?",
  m: "네, 확인해 볼게요. 지원자는 세 명입니다. 첫째, 에밀리 클락이 오전 10시에 예정되어 있습니다. 둘째, 사라 김이 오후 1시에 면접을 봅니다. 마지막으로 케빈 무어가 오후 3시에 면접을 봅니다.",
  e: "Graphic Designer 칸을 전부 찾으면 세 명이에요. 세 개일 때는 First, Second, Lastly 로 말해요.",
  v: [["candidates","지원자들"],["Lastly","마지막으로"],["be interviewed","면접을 보다"]] }],
["date is the event", {
  q: "행사는 며칠이고, 어디서 열리나요?",
  m: "행사는 5월 20일 토요일 메인홀에서 열립니다. 오전 10시에 시작합니다.",
  e: "8번 공식 그대로예요. on Saturday, May 20th, in the Main Hall. the Main 은 m이 자음이라 더 메인이에요.",
  v: [["event","행사"],["Main Hall","큰 강당"]] }],
["book signing will be", {
  q: "책 사인회가 오후에 있다고 들었는데, 맞나요?",
  m: "사실, 죄송하지만 잘못 알고 계십니다. 책 사인회는 로버트 홀이 오전 11시부터 낮 12시까지 진행합니다. 혼동 없도록 참고해 주세요.",
  e: "오후라고 했지만 표에는 오전 11시예요. Actually 로 바로잡고, 시간과 진행자 by Robert Hall 까지 말해요.",
  v: [["book signing","책 사인회"],["in the afternoon","오후에"]] }],
["events led by Robert", {
  q: "로버트 홀이 진행하는 행사를 모두 알려줄 수 있나요?",
  m: "네, 확인해 볼게요. 첫째, 고요한 강 책 사인회가 오전 11시에 로버트 홀 진행으로 예정되어 있습니다. 둘째, 첫 소설 쓰기 워크숍이 오후 1시에 로버트 홀 진행으로 열립니다.",
  e: "표에서 Robert Hall 을 찾으면 두 줄이에요. First, 행사 is scheduled at 시간 by 사람. Second, 행사 will be held at 시간 by 사람. 노트 10번 공식 그대로예요.",
  v: [["workshop","워크숍, 실습 강좌"],["novel","소설"]] }],

/* ---------- Part 5 ---------- */
["work on weekends", {
  q: "다음 주장에 동의하나요, 반대하나요? 회사는 주말에 일하는 직원에게 보너스를 줘야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 직원들이 열심히 일하도록 동기를 줄 수 있습니다. 직원들이 일에 만족하게 되어 업무에 집중하고 더 효율적이고 생산적으로 일할 수 있습니다. 제 경험으로는 작년에 인턴이었을 때 주말 근무로 보너스를 받았습니다. 그게 열심히 일하는 동기가 되었고 큰 도움이 됐습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "보너스, 급여, 복지 문제는 노트의 보너스 템플릿을 그대로 써요. motivate workers 에서 workers 발음에 주의하세요. From my experience 는 인턴 경험 하나로 정해 두면 어떤 회사 문제든 다시 쓸 수 있어요.",
  v: [["motivate","동기를 부여하다"],["satisfied with","~에 만족한"],["efficiently and productively","효율적이고 생산적으로"]] }],
["volunteer work", {
  q: "다음 주장에 동의하나요, 반대하나요? 고등학생은 봉사활동을 의무로 해야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 사회성, 팀워크, 책임감 같은 많은 것을 배울 수 있습니다. 이런 능력은 평생 가치가 있어서 그들의 미래에 큰 도움이 될 겁니다. 제 경험으로는 고등학생 때 도서관에서 봉사했고 유용한 능력을 많이 배웠습니다. 큰 도움이 됐습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "학생, 교육, 봉사, 체험 문제는 배움 템플릿이에요. such as 뒤에 social skills, teamwork, responsibility 를 나열해요. be required to 는 ~하도록 의무화되다라는 뜻이에요.",
  v: [["be required to","~하도록 의무화되다"],["volunteer work","봉사활동"],["valuable for a lifetime","평생 가치 있는"],["responsibility","책임감"]] }],
["use of paper", {
  q: "다음 주장에 동의하나요, 반대하나요? 회사는 덜 편하더라도 사무실의 종이 사용을 줄여야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 환경에 좋습니다. 요즘 오염은 심각한 문제이고, 종이를 덜 쓰면 많은 나무를 아낄 수 있습니다. 제 경험으로는 고등학생 때 환경에 대해 배웠습니다. 환경의 중요성을 이해할 수 있어서 아주 유용했습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "환경 관련 문제는 환경 템플릿이에요. Pollution is a serious issue these days 한 문장은 거의 모든 환경 문제에 쓸 수 있어요.",
  v: [["reduce","줄이다"],["pollution","오염"],["a serious issue","심각한 문제"],["save trees","나무를 아끼다"]] }],
["relaxation space", {
  q: "다음 주장에 동의하나요, 반대하나요? 회사는 직원들에게 라운지 같은 휴식 공간을 제공해야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 정신 건강에 좋습니다. 스트레스를 풀어주고 바쁜 근무 중에 잠깐 쉬며 긴장을 풀 수 있습니다. 제 경험으로는 인턴 때 스트레스가 정말 심했는데, 라운지에서 쉬는 것이 재충전하고 더 잘 집중하는 데 큰 도움이 됐습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "휴식, 여가, 취미 문제는 정신건강 템플릿이에요. relieves their stress 는 스트레스를 풀어준다, relax 는 쉬다라는 뜻이에요.",
  v: [["relaxation space","휴식 공간"],["mental health","정신 건강"],["relieve stress","스트레스를 풀다"],["stressed out","스트레스를 받은"]] }],
["in person or online", {
  q: "팀 프로젝트에는 직접 만나서 하는 회의와 온라인 회의 중 어느 쪽이 더 나은가요? 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "직접 만나서 하는 회의가 더 낫습니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 팀원들이 각자 업무에 집중하게 도와줍니다. 그 결과 더 효율적이고 생산적으로 일할 수 있습니다. 제 경험으로는 회사에서 일했을 때 직접 만나는 회의 덕분에 일에 집중할 수 있었습니다. 그러므로 더 나은 방법이라고 봅니다.",
  e: "둘 중 하나를 고르는 문제는 I agree 대신 I'd say A is better 로 시작해요. 업무, 회의 문제는 업무 템플릿이에요.",
  v: [["in person","직접 만나서"],["stay focused on","~에 계속 집중하다"],["as a result","그 결과"]] }],
["have a pet", {
  q: "다음 주장에 동의하나요, 반대하나요? 부모는 아이가 반려동물을 키우게 해줘야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 인내심과 책임감 같은 많은 것을 배울 수 있습니다. 이런 능력은 평생 가치가 있어서 그들의 미래에 큰 도움이 될 겁니다. 제 경험으로는 초등학생 때 개를 키웠고 유용한 것을 많이 배웠습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "반려동물도 노트에서 배움 템플릿 대상이에요. such as 뒤에 patience 인내심, responsibility 책임감을 넣어요.",
  v: [["pet","반려동물"],["patience","인내심"],["elementary school","초등학교"]] }],
["extra days off", {
  q: "다음 주장에 동의하나요, 반대하나요? 회사는 현금 보너스 대신 추가 휴가를 줘야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 정신 건강에 좋습니다. 스트레스를 풀어주고 가족과 쉴 수 있습니다. 제 경험으로는 대학생 때 스트레스가 정말 심했는데, 며칠 쉬는 게 큰 도움이 됐습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "보너스라는 말이 나오지만 핵심은 휴가라서 정신건강 템플릿이 더 잘 맞아요. 보너스 쪽을 고르면 보너스 템플릿을 쓰면 돼요. 어느 쪽이든 템플릿 하나만 확실히 말하면 돼요.",
  v: [["days off","휴가, 쉬는 날"],["instead of","~대신에"],["cash bonus","현금 보너스"]] }],
["public transportation", {
  q: "다음 주장에 동의하나요, 반대하나요? 도시는 새 도로보다 대중교통에 돈을 더 써야 한다. 구체적인 이유와 예시를 들어 의견을 말하세요.",
  m: "저는 이 주장에 동의합니다. 왜 그렇게 생각하는지 설명하겠습니다. 무엇보다 환경에 좋습니다. 요즘 오염은 심각한 문제이고, 더 많은 사람이 버스나 지하철을 타면 대기오염이 줄어듭니다. 제 경험으로는 고등학생 때 환경에 대해 배웠고, 대중교통의 중요성을 이해했습니다. 그러므로 좋은 생각이라고 봅니다.",
  e: "교통 문제도 환경 템플릿으로 연결하면 쉬워요. if more people take the bus 처럼 if 문장 하나로 근거를 붙였어요.",
  v: [["public transportation","대중교통"],["air pollution","대기오염"],["take the bus or subway","버스나 지하철을 타다"]] }]
];

function explFor(it){
  const src = it.part === 2 ? 'scene:' + it.scene : (it.q || it.text || '');
  const hit = EXPL.find(([k]) => src.includes(k));
  return hit ? hit[1] : null;
}
function topicKo(intro){
  const m = /interview about (.+?)\.?$/.exec(intro || '');
  return m ? (TOPIC_KO[m[1]] || m[1]) : '';
}
