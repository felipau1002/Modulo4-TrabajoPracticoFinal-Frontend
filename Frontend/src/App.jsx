import AppRouter from "./Routes/AppRouter"
import Footer from "./Components/Layout/Footer.jsx"

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-app-bg text-app-text">
      <div className="flex flex-1 flex-col">
        <AppRouter />
      </div>
      <Footer />
    </div>
  )
}

export default App
