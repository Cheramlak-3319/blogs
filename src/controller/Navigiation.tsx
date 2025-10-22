import { FaBars } from "react-icons/fa";
type NavigationProps = {
  toggleSidebar: () => void;
}
const Navigiation :React.FC<NavigationProps> = ({toggleSidebar}) => {
  return (
    <header className='w-full h-[15%] fixed top-0 left-0 z-20 shadow-yellow-600 shadow-lg bg-gray-100'>
      <nav className='flex px-8 py-6 justify-between items-center'>
        <div className='font-bold text-2xl rounded-ee-2xl rounded-ss-2xl px-2 py-2 hover:bg-gray-200 cursor-pointer border-[0.3px] border-gray-200'>
            DStv Stream
        </div>
        <div className="hidden md:flex items-center space-x-6 text-gray-700">
            <button className='cursor-pointer hover:text-yellow-700'>Home</button>
            <button className='cursor-pointer hover:text-yellow-700'>Stream</button>
            <button className='cursor-pointer hover:text-yellow-700'>Tv Guide</button>
            <button className='cursor-pointer hover:text-yellow-700'>Setting</button>
        </div>

        <button onClick={toggleSidebar} className="md:hidden text-yellow-700 text-2xl focus:outline-none focus:text-gray-800">
          <FaBars />
        </button>
      </nav>
    </header>
  )
}

export default Navigiation
