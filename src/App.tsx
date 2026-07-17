import { useState } from 'react'
import BottomNav from './components/BottomNav/BottomNav'
import RateCalculator from './pages/RateCalculator/RateCalculator'
import HallmarkMaker from './pages/HallmarkMaker/HallmarkMaker'
import PurityMaker from './pages/PurityMaker/PurityMaker'
import SilverBill from './pages/SilverBill/SilverBill'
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
          {PAGES[activeTab]}
        </main>
        <BottomNav tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </GoldRatesProvider>
  )
}

export default App


