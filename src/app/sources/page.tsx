import { PolicyPage } from '@/app/components/policy-page/PolicyPage'

function Source({ href, name, detail }: { href: string, name: string, detail: string }) {
    return (
        <>
            <a href={href} target="_blank" rel="noreferrer" className="font-semibold text-primary-text underline underline-offset-4">{name}</a>
            <span className="block text-sm text-muted-foreground">{detail}</span>
        </>
    )
}

const SOURCES = [
    {
        title: '영양정보',
        content: [
            <Source
                key="barcode"
                href="https://www.foodsafetykorea.go.kr/api/openApiInfo.do?svc_no=C005"
                name="바코드연계제품정보"
                detail="식품의약품안전처, 식품안전나라. 바코드로 제품을 찾을 때 써요."
            />,
            <Source
                key="processed"
                href="https://www.data.go.kr/data/15100066/standard.do"
                name="전국통합식품영양성분정보(가공식품) 표준데이터"
                detail="식품의약품안전처, 공공데이터포털. 제품의 칼로리와 단백질을 찾을 때 써요."
            />,
            <Source
                key="dish"
                href="https://www.data.go.kr/data/15100070/standard.do"
                name="전국통합식품영양성분정보(음식) 표준데이터"
                detail="식품의약품안전처, 공공데이터포털. 음식과 가게 메뉴의 칼로리와 단백질을 찾을 때 써요. 2026년 11월 25일 기준이에요."
            />,
            <Source
                key="ingredient"
                href="https://www.data.go.kr/data/15100065/standard.do"
                name="전국통합식품영양성분정보(원재료성식품) 표준데이터"
                detail="농촌진흥청·국립수산과학원·식품의약품안전처, 공공데이터포털. 과일, 고기 같은 재료의 칼로리와 단백질을 찾을 때 써요. 2026년 1월 13일 기준이에요."
            />,
            <Source
                key="off"
                href="https://world.openfoodfacts.org"
                name="Open Food Facts"
                detail="전 세계 사용자가 함께 만드는 식품 자료예요. 국내 자료에 없는 제품을 찾을 때 써요."
            />,
            <Source
                key="odbl"
                href="https://opendatacommons.org/licenses/odbl/1-0/"
                name="Open Database License (ODbL) 1.0"
                detail="Open Food Facts 자료에 적용되는 이용 조건이에요."
            />,
            '자료의 수치는 실제 제품과 다를 수 있어요. 포장지에 적힌 값과 다르면 직접 고쳐 주세요. AI가 채운 값은 추정한 값이에요.',
        ],
    },
    {
        title: '그림과 글꼴',
        content: [
            <Source
                key="emoji"
                href="https://github.com/microsoft/fluentui-emoji"
                name="Fluent Emoji"
                detail="Microsoft Corporation, MIT License. 음식 그림에 써요."
            />,
            <Source
                key="pretendard"
                href="https://github.com/orioncactus/pretendard"
                name="Pretendard"
                detail="SIL Open Font License 1.1"
            />,
            <Source
                key="jua"
                href="https://fonts.google.com/specimen/Jua"
                name="주아(Jua)"
                detail="The Jua Project Authors, SIL Open Font License 1.1"
            />,
        ],
    },
    {
        title: '오픈소스',
        content: [
            <Source
                key="zxing-wasm"
                href="https://github.com/Sec-ant/zxing-wasm"
                name="zxing-wasm"
                detail="MIT License. 바코드를 읽을 때 써요."
            />,
            <Source
                key="zxing-cpp"
                href="https://github.com/zxing-cpp/zxing-cpp"
                name="ZXing-C++"
                detail="Apache License 2.0"
            />,
        ],
    },
]

export default function SourcesPage() {
    return <PolicyPage title="자료 출처" sections={SOURCES} />
}
