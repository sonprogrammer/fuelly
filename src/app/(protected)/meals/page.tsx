import TodayMenuComponent from '../../components/TodayMenuComponent'
import AddMenu from '../../components/AddMenu'

export default function MealsPage() {

    return (
        <div className='mx-auto grid max-w-[1080px] grid-cols-1 gap-4 px-5 pb-10 pt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:pt-9'>
            <TodayMenuComponent />
            <AddMenu />
        </div>
    )
}
