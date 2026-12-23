
import { StatsPageSection } from '@/app/components/stats-page'


export default function StatsPage() {
    return (
        <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-4 px-5 pb-10 pt-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:pt-9">
            <StatsPageSection />      
        </div>
    );
}
