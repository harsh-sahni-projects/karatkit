import { useState } from 'react'
import BottomNav from './components/BottomNav/BottomNav'
import ScrollShade from './components/ScrollShade/ScrollShade'
import RateCalculator from './tools/RateCalculator/RateCalculator'
import HallmarkMaker from './tools/HallmarkMaker/HallmarkMaker'
import PurityMaker from './tools/PurityMaker/PurityMaker'
import SilverBill from './tools/SilverBill/SilverBill'
import { TABS } from './constants/tabs'
import type { TabId } from './types'
import { GoldRatesProvider } from './context/GoldRatesContext'

const PAGES: Record<TabId, React.ReactElement> = {
  rate:   <RateCalculator />,
  bill:   <HallmarkMaker />,
  purity: <PurityMaker />,
  silver: <SilverBill />,
}

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('rate')

  return (
    <GoldRatesProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <main className="flex-1 pb-20">
          {(Object.entries(PAGES) as [TabId, React.ReactElement][]).map(([id, page]) => (
            <div key={id} className={id === activeTab ? '' : 'hidden'}>
              {page}
            </div>
          ))}
        </main>
        <ScrollShade />
        <BottomNav tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </GoldRatesProvider>
  )
}

export default App


