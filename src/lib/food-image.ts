export interface FoodImageInfo {
    image: string
    color: string
}

const DEFAULT_IMAGE: FoodImageInfo = { image: 'fork_and_knife_with_plate', color: 'bg-food-sky' }

// 음식 이름에 들어 있는 말로 그림과 배경색을 고른다. 위에서부터 먼저 맞는 것을 쓰므로
// 요리 이름을 재료 이름보다 위에 둔다. (예: 감자탕, 감자튀김이 감자보다 먼저)
const FOOD_IMAGES: [RegExp, string, string][] = [
    // 이름이 분명한 요리
    [/샐러드/, 'green_salad', 'bg-food-mint'],
    [/도시락|정식|백반/, 'bento_box', 'bg-food-sky'],
    [/김밥|주먹밥/, 'rice_ball', 'bg-food-lemon'],
    [/초밥|스시|사시미|(?<!육)회$|회덮밥/, 'sushi', 'bg-food-peach'],
    [/카레|덮밥|하이라이스/, 'curry_rice', 'bg-food-lemon'],
    [/피자/, 'pizza', 'bg-food-lemon'],
    [/버거/, 'hamburger', 'bg-food-peach'],
    [/핫도그|소시지|소세지|비엔나/, 'hot_dog', 'bg-food-peach'],
    [/샌드위치|파니니/, 'sandwich', 'bg-food-mint'],
    [/타코(?!야)/, 'taco', 'bg-food-lemon'],
    [/부리또|브리또|부리토|케밥/, 'burrito', 'bg-food-mint'],
    [/파스타|스파게티|리조또/, 'spaghetti', 'bg-food-peach'],
    [/떡볶이|찌개|전골|국밥|스튜|찜|마라|탕$|(?<!떡|만둣|만두)국$|죽$/, 'pot_of_food', 'bg-food-peach'],
    [/면$|사발면|컵면|누들|짜파게티|라면|라멘|국수|우동|소바|냉면|짜장|짬뽕|쫄면|떡국|만둣국|만두국/, 'steaming_bowl', 'bg-food-peach'],
    [/만두|교자|딤섬/, 'dumpling', 'bg-food-lemon'],
    [/감자튀김|프렌치프라이|웨지감자/, 'french_fries', 'bg-food-pink'],

    // 음료
    [/프로틴.*(쉐이크|셰이크)|쉐이크|셰이크|스무디|주스|콜라|사이다|에이드|음료/, 'cup_with_straw', 'bg-food-sky'],
    [/커피|아메리카노|라떼|에스프레소|카푸치노|코코아/, 'hot_beverage', 'bg-food-peach'],
    [/우유|두유/, 'glass_of_milk', 'bg-food-sky'],
    [/녹차|홍차|보리차|유자차|캐모마일|밀크티|^차$/, 'teacup_without_handle', 'bg-food-mint'],
    [/맥주/, 'beer_mug', 'bg-food-lemon'],
    [/와인/, 'wine_glass', 'bg-food-pink'],
    [/소주|막걸리|사케|청주/, 'sake', 'bg-food-sky'],

    // 빵과 간식
    [/팬케이크|핫케이크/, 'pancakes', 'bg-food-lemon'],
    [/컵케이크|머핀/, 'cupcake', 'bg-food-pink'],
    [/케이크|케익/, 'shortcake', 'bg-food-pink'],
    [/와플/, 'waffle', 'bg-food-lemon'],
    [/크루아상|크로와상|크루와상/, 'croissant', 'bg-food-lemon'],
    [/도넛|도너츠/, 'doughnut', 'bg-food-pink'],
    [/(?<!스)파이(?!시)|타르트/, 'pie', 'bg-food-peach'],
    [/아이스크림|젤라또|빙수/, 'soft_ice_cream', 'bg-food-sky'],
    [/쿠키|비스킷|크래커|과자/, 'cookie', 'bg-food-lemon'],
    [/초콜릿|초콜렛|초코|프로틴바|단백질바|에너지바/, 'chocolate_bar', 'bg-food-pink'],
    [/팝콘/, 'popcorn', 'bg-food-pink'],
    [/사탕|젤리|캐러멜/, 'candy', 'bg-food-pink'],
    [/빵|토스트|베이글|바게트/, 'bread', 'bg-food-lemon'],
    [/떡$|인절미|송편|경단/, 'dango', 'bg-food-pink'],
    [/요거트|요구르트|시리얼|그래놀라|오트밀/, 'bowl_with_spoon', 'bg-food-sky'],

    // 조리법
    [/새우튀김|튀김|돈까스|돈가스|탕수육/, 'fried_shrimp', 'bg-food-lemon'],
    [/볶음|프라이|부침|비빔밥|오믈렛|파전|김치전|해물전/, 'cooking', 'bg-food-lemon'],

    // 고기와 해산물
    [/참치|통조림|스팸/, 'canned_food', 'bg-food-sky'],
    [/연어/, 'sushi', 'bg-food-peach'],
    [/족발|보쌈|수육|등갈비|폭립/, 'meat_on_bone', 'bg-food-peach'],
    [/계란|달걀|메추리알/, 'egg', 'bg-food-lemon'],
    [/닭|치킨/, 'poultry_leg', 'bg-food-peach'],
    [/돼지|삼겹|목살|베이컨|제육/, 'bacon', 'bg-food-pink'],
    [/소고기|쇠고기|스테이크|불고기|갈비|육회|고기/, 'cut_of_meat', 'bg-food-pink'],
    [/새우/, 'shrimp', 'bg-food-peach'],
    [/오징어|문어|낙지|주꾸미|쭈꾸미/, 'squid', 'bg-food-pink'],
    [/꽃게|대게|게살|킹크랩|크랩/, 'crab', 'bg-food-pink'],
    [/^굴(?!비)|생굴/, 'oyster', 'bg-food-sky'],
    [/생선|고등어|갈치|삼치|굴비|조기|가자미|광어|명태|동태|멸치/, 'fish', 'bg-food-sky'],

    // 콩, 유제품
    [/두부/, 'butter', 'bg-food-mint [&>img]:saturate-[0.12] [&>img]:brightness-[1.14]'],
    [/아몬드|땅콩|견과|호두|캐슈넛|피스타치오/, 'peanuts', 'bg-food-lemon'],
    [/(버터|치즈)칩|스낵/, 'cookie', 'bg-food-lemon'],
    [/치즈/, 'cheese_wedge', 'bg-food-lemon'],
    [/버터/, 'butter', 'bg-food-lemon'],

    // 과일
    [/파인애플/, 'pineapple', 'bg-food-lemon'],
    [/아보카도/, 'avocado', 'bg-food-mint'],
    [/바나나/, 'banana', 'bg-food-lemon'],
    [/딸기/, 'strawberry', 'bg-food-pink'],
    [/사과/, 'red_apple', 'bg-food-pink'],
    [/포도/, 'grapes', 'bg-food-sky'],
    [/수박/, 'watermelon', 'bg-food-pink'],
    [/멜론|참외/, 'melon', 'bg-food-mint'],
    [/귤|오렌지|한라봉|자몽/, 'tangerine', 'bg-food-peach'],
    [/블루베리/, 'blueberries', 'bg-food-sky'],
    [/키위/, 'kiwi_fruit', 'bg-food-mint'],
    [/망고/, 'mango', 'bg-food-lemon'],
    [/복숭아/, 'peach', 'bg-food-peach'],
    [/체리/, 'cherries', 'bg-food-pink'],
    [/레몬/, 'lemon', 'bg-food-lemon'],
    [/^배$/, 'pear', 'bg-food-mint'],

    // 채소
    [/고구마/, 'roasted_sweet_potato', 'bg-food-peach'],
    [/감자/, 'potato', 'bg-food-lemon'],
    [/옥수수/, 'ear_of_corn', 'bg-food-lemon'],
    [/방울토마토|토마토/, 'tomato', 'bg-food-pink'],
    [/당근/, 'carrot', 'bg-food-peach'],
    [/버섯/, 'brown_mushroom', 'bg-food-peach'],
    [/양파/, 'onion', 'bg-food-lemon'],
    [/마늘/, 'garlic', 'bg-food-pink'],
    [/오이/, 'cucumber', 'bg-food-mint'],
    [/파프리카|피망/, 'bell_pepper', 'bg-food-mint'],
    [/고추/, 'hot_pepper', 'bg-food-pink'],
    [/^가지/, 'eggplant', 'bg-food-sky'],
    [/김치|나물|상추|양배추|배추|시금치|케일|깻잎|쌈/, 'leafy_green', 'bg-food-mint'],
    [/채소|야채|브로콜리/, 'green_salad', 'bg-food-mint'],
    [/콩|낫토/, 'beans', 'bg-food-peach'],
    [/꿀$/, 'honey_pot', 'bg-food-lemon'],

    // 밥
    [/현미|잡곡/, 'cooked_rice', 'bg-food-mint [&>img]:sepia-[0.55] [&>img]:saturate-[0.8]'],
    [/밥|햇반/, 'cooked_rice', 'bg-food-pink'],
]

// 직접 고를 수 있는 그림 목록. 규칙에 있는 그림을 한 번씩만 담고, 첫 낱말을 그림 이름으로 쓴다.
export const FOOD_IMAGE_OPTIONS: (FoodImageInfo & { label: string })[] = [
    ...new Map(
        FOOD_IMAGES
            .filter(([, , color]) => !color.includes('[&>img]')) // 두부, 현미밥처럼 색을 바꿔 쓰는 그림은 뺀다
            .map(([keyword, image, color]) => [image, { image, color, label: keyword.source.replace(/\(\?<?[!=][^)]*\)/g, '').match(/[가-힣]+/)![0] }] as const)
            .reverse() // 같은 그림이 여러 번 나오면 먼저 나온 규칙을 쓴다
    ).values()
].reverse().concat({ ...DEFAULT_IMAGE, label: '접시' })

// 사용자가 고른 그림(picked)이 있으면 그 그림을 쓴다
export function getFoodImage(name: string, picked?: string): FoodImageInfo {
    const option = picked && FOOD_IMAGE_OPTIONS.find(({ image }) => image === picked)
    if (option) return option

    const found = FOOD_IMAGES.find(([keyword]) => keyword.test(name))

    return found ? { image: found[1], color: found[2] } : DEFAULT_IMAGE
}
