import MovieLists from "./controller/Home"
import NavigiationWithSidebar from "./controller/NavigiationWithSidebar"

const App = () => {
  return (
    <div>
     <NavigiationWithSidebar />
     <MovieLists />
    </div>
  )
}

export default App
