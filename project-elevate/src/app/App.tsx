import { AppProviders } from '@/app/providers/AppProviders'
import { FoundationScene } from '@/scenes/foundation/FoundationScene'

export function App() {
  return (
    <AppProviders>
      <FoundationScene />
    </AppProviders>
  )
}

export default App
