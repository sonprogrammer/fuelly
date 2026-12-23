import Image from 'next/image'
import { cn } from '@/lib/utils'

// 음식 이름에 들어 있는 말로 그림과 배경색을 고른다. 위에서부터 먼저 맞는 것을 쓴다.
const FOOD_IMAGES: [RegExp, string, string][] = [
    [/샐러드|채소|야채|브로콜리/, 'green_salad', 'bg-food-mint'],
    [/도시락/, 'bento_box', 'bg-food-sky'],
    [/김밥|주먹밥/, 'rice_ball', 'bg-food-lemon'],
    [/카레/, 'curry_rice', 'bg-food-lemon'],
    [/찌개|전골|국밥|스튜|라면|국수|탕$|국$|죽$/, 'pot_of_food', 'bg-food-peach'],
    [/요거트|요구르트|시리얼|그래놀라|오트밀/, 'bowl_with_spoon', 'bg-food-sky'],
    [/쉐이크|셰이크|스무디|주스|커피|라떼|콜라|음료/, 'cup_with_straw', 'bg-food-sky'],
    [/우유|두유/, 'glass_of_milk', 'bg-food-sky'],
    [/볶음|프라이|부침/, 'cooking', 'bg-food-lemon'],
    [/참치|통조림|스팸/, 'canned_food', 'bg-food-sky'],
    [/초밥|스시|연어/, 'sushi', 'bg-food-peach'],
    [/계란|달걀/, 'egg', 'bg-food-lemon'],
    [/닭|치킨/, 'poultry_leg', 'bg-food-peach'],
    [/돼지|삼겹|목살|베이컨/, 'bacon', 'bg-food-pink'],
    [/소고기|쇠고기|스테이크|불고기|갈비|고기/, 'cut_of_meat', 'bg-food-pink'],
    [/두부/, 'butter', 'bg-food-mint [&>img]:saturate-[0.12] [&>img]:brightness-[1.14]'],
    [/버터|치즈/, 'butter', 'bg-food-lemon'],
    [/고구마/, 'roasted_sweet_potato', 'bg-food-peach'],
    [/바나나/, 'banana', 'bg-food-lemon'],
    [/딸기/, 'strawberry', 'bg-food-pink'],
    [/토마토/, 'tomato', 'bg-food-pink'],
    [/당근/, 'carrot', 'bg-food-peach'],
    [/아몬드|땅콩|견과|호두/, 'peanuts', 'bg-food-lemon'],
    [/현미|잡곡/, 'cooked_rice', 'bg-food-mint [&>img]:sepia-[0.55] [&>img]:saturate-[0.8]'],
    [/밥/, 'cooked_rice', 'bg-food-pink'],
]

export function FoodImage({ name, className }: { name: string; className?: string }) {
    const [, image, color] = FOOD_IMAGES.find(([keyword]) => keyword.test(name))
        ?? [null, 'fork_and_knife_with_plate', 'bg-food-sky']

    return (
        <span className={cn('grid aspect-square w-14 shrink-0 place-items-center rounded-[18px]', color, className)}>
            <Image src={`/food/${image}.png`} alt="" width={96} height={96} className="size-[70%]" />
        </span>
    )
}
