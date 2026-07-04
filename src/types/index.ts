export type TabId = 'rate' | 'bill' | 'purity' | 'silver'

export interface Tab {
  id: TabId
  label: string
  icon: string
}
