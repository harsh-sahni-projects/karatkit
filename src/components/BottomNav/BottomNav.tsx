import type { Tab, TabId } from '../../types'

interface BottomNavProps {
  tabs: Tab[]
  activeTab: TabId
  onTabChange: (id: TabId) => void
}

export default function BottomNav({ tabs, activeTab, onTabChange }: BottomNavProps) {
  return (
    <section>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center
                          py-3 gap-1 text-xs font-medium transition-colors duration-100 cursor-pointer
                          ${isActive ? 'text-yellow-600 bg-yellow-50' : 'text-gray-400'}
                          ${!isActive && 'hover:bg-gray-50'}`
                        }
            >
              <span className="text-2xl leading-none">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          )
        })}
      </nav>
    </section>
  )
}
