import {useState} from 'react'
import Navigation from './Navigiation'
import SideBar from './SideBar'
const NavigiationWithSidebar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
    }
  return (
    <div>
      <Navigation toggleSidebar={toggleSidebar} />
      <SideBar isOpen={isOpen} toggleSidebar={toggleSidebar} />
    </div>
  )
}

export default NavigiationWithSidebar
