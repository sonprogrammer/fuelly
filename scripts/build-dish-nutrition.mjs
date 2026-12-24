// 식약처 음식 영양성분 자료를 앱에서 쓰는 파일(src/data/dish-nutrition.json)로 줄인다.
// https://www.data.go.kr/data/15100070/standard.do 에서 CSV를 내려받은 뒤 실행한다.
//   node scripts/build-dish-nutrition.mjs <내려받은 CSV>
import { readFileSync, writeFileSync } from 'node:fs'

const parseLine = line => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(found => found[1]?.replaceAll('""', '"') ?? found[2])

const [head, ...lines] = new TextDecoder('euc-kr').decode(readFileSync(process.argv[2])).trim().split(/\r?\n/)
const columns = parseLine(head)
const rows = lines.map(line => Object.fromEntries(parseLine(line).map((value, i) => [columns[i], value])))

// 급식은 1인분이 작아서 뺀다. 앞에 있는 자료를 먼저 쓰므로 직접 분석한 값, 최근 값 순서로 둔다.
const priority = row => (row.식품기원명.includes('분석') ? '1' : '0') + row.데이터생성일자
// 100g에 900kcal(순수한 지방)를 넘는 값은 잘못 적힌 자료다.
const dishes = rows.filter(row => !row.식품기원명.includes('급식') && Number(row['에너지(kcal)']) <= 900).sort((a, b) => priority(b).localeCompare(priority(a)))

const result = {}
const seen = new Set()
for (const row of dishes) {
    const brand = row.업체명 === '해당없음' ? '' : row.업체명
    const base = row.영양성분함량기준량
    const key = [brand, row.식품명, base, row.식품중량].join('|')
    if (seen.has(key)) continue
    seen.add(key)
    if (base !== '100g' && base !== '100ml') throw new Error(`모르는 기준량 ${base}`)

    // 전체 무게가 기준량과 같으면 실제 무게를 모른다는 뜻이다
    const total = row.식품중량 === base ? 0 : parseFloat(row.식품중량) || 0
    ;(result[brand] ??= []).push([row.식품명, Number(row['에너지(kcal)']), Number(row['단백질(g)']), base.slice(3), total])
}

const json = Object.entries(result).map(([brand, items]) => `${JSON.stringify(brand)}:${JSON.stringify(items)}`)
writeFileSync(new URL('../src/data/dish-nutrition.json', import.meta.url), `{\n${json.join(',\n')}\n}\n`)
console.log(`${seen.size}개 저장`)
