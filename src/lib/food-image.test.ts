import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FOOD_IMAGE_OPTIONS, getFoodImage } from './food-image'

describe('getFoodImage', () => {
    it.each([
        ['피자', 'pizza'], ['치즈버거', 'hamburger'], ['딸기 케이크', 'shortcake'], ['초콜릿', 'chocolate_bar'], ['사과', 'red_apple'],
        ['짜장면', 'steaming_bowl'], ['쌀국수', 'steaming_bowl'], ['김치찌개', 'pot_of_food'], ['마라탕', 'pot_of_food'], ['떡볶이', 'pot_of_food'],
        ['돈까스', 'fried_shrimp'], ['고등어구이', 'fish'], ['아이스 아메리카노', 'hot_beverage'], ['맥주', 'beer_mug'], ['김치', 'leafy_green'],
    ])('%s은(는) %s 그림을 쓴다', (name, image) => {
        expect(getFoodImage(name).image).toBe(image)
    })

    it.each([
        ['스파이시 치킨', 'poultry_leg'], ['감자탕', 'pot_of_food'], ['감자튀김', 'french_fries'], ['초코우유', 'glass_of_milk'], ['바나나우유', 'glass_of_milk'],
        ['치킨버거', 'hamburger'], ['닭가슴살 샐러드', 'green_salad'], ['땅콩버터', 'peanuts'], ['파인애플', 'pineapple'], ['팬케이크', 'pancakes'],
        ['떡국', 'steaming_bowl'], ['떡갈비', 'cut_of_meat'], ['육회', 'cut_of_meat'], ['굴비', 'fish'], ['굴국밥', 'pot_of_food'],
        ['참치김밥', 'rice_ball'], ['새우볶음밥', 'cooking'], ['콩나물국', 'pot_of_food'], ['치즈케이크', 'shortcake'], ['아이스크림', 'soft_ice_cream'],
        ['제육덮밥', 'curry_rice'], ['보쌈', 'meat_on_bone'], ['양배추', 'leafy_green'], ['타코야끼', 'fork_and_knife_with_plate'],
        ['허니버터칩', 'cookie'], ['바나나칩', 'banana'],
        ['김치사발면', 'steaming_bowl'], ['불닭볶음면', 'steaming_bowl'], ['해물볶음', 'cooking'], ['햇반', 'cooked_rice'],
    ])('다른 음식 이름이 섞인 %s은(는) %s 그림을 쓴다', (name, image) => {
        expect(getFoodImage(name).image).toBe(image)
    })

    it.each([
        ['흰쌀밥', 'cooked_rice'], ['계란', 'egg'], ['소고기', 'cut_of_meat'], ['돼지고기', 'bacon'], ['닭가슴살', 'poultry_leg'], ['연어', 'sushi'], ['참치 통조림', 'canned_food'],
        ['두부', 'butter'], ['우유', 'glass_of_milk'], ['그릭 요거트', 'bowl_with_spoon'], ['현미밥', 'cooked_rice'], ['고구마', 'roasted_sweet_potato'], ['바나나', 'banana'], ['아몬드', 'peanuts'],
    ])('기본 음식 %s의 그림은 그대로 %s이다', (name, image) => {
        expect(getFoodImage(name).image).toBe(image)
    })

    it('사용자가 고른 그림이 있으면 그 그림을 쓰고, 없는 그림이면 이름에 맞는 그림을 쓴다', () => {
        expect(getFoodImage('김치', 'steaming_bowl').image).toBe('steaming_bowl')
        expect(getFoodImage('김치', '없는 그림').image).toBe('leafy_green')
    })

    it('고를 수 있는 그림은 겹치지 않고, 규칙에 있는 그림을 모두 담는다', () => {
        const options = FOOD_IMAGE_OPTIONS.map(({ image }) => image)
        const source = readFileSync('src/lib/food-image.ts', 'utf8')
        const images = [...source.matchAll(/, '([a-z_]+)', 'bg-food/g)].map(([, image]) => image)

        expect(new Set(options).size).toBe(options.length)
        expect(new Set(options)).toEqual(new Set([...images, 'fork_and_knife_with_plate']))
    })

    it('모르는 음식은 접시 그림을 쓴다', () => {
        expect(getFoodImage('홍길동').image).toBe('fork_and_knife_with_plate')
        expect(getFoodImage('').image).toBe('fork_and_knife_with_plate')
    })

    it('쓰는 그림이 모두 public/food에 있다', () => {
        const source = readFileSync('src/lib/food-image.ts', 'utf8')
        const images = [...source.matchAll(/, '([a-z_]+)', 'bg-food/g)].map(([, image]) => image)

        expect(images.length).toBeGreaterThan(70)
        expect(images.filter((image) => !existsSync(`public/food/${image}.webp`))).toEqual([])
    })
})
