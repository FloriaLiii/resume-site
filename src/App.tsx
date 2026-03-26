import ResumePage from './ResumePage'
import PortfolioPage from './PortfolioPage'

function App() {
  return (
    <>
      <PortfolioPage />
      <div className="print-only">
        <ResumePage />
      </div>
    </>
  )
}

export default App
