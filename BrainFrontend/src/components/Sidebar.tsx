
import { BrainIcon } from "./Icons/BrainIcon"
import { DashBoardIcon } from "./Icons/DashBoardIcon"
import { DocumentIcon } from "./Icons/DocumentIcon"
import { TwitterIcon } from "./Icons/TwitterIcon"
import { YoutubeIcon } from "./Icons/YoutubeIcon"
import { SidebarItem } from "./SidebarItem"


export const Sidebar = () => {
  return (
    <div className="flex flex-col">
  <div className="h-screen bg-white text-black p-6 w-[200px] shadow-lg">
    <div className="mb-20">
      <SidebarItem text="Brainly" startIcon={<BrainIcon />} />
    </div>
    
    <ul className="space-y-4">
      <li className="cursor-pointer hover:text-lg">
        <SidebarItem text="Dashboard" startIcon={<DashBoardIcon />} />
      </li>
      <li className="cursor-pointer hover:text-lg">
        <SidebarItem text="Twitter" startIcon={<TwitterIcon />} />
      </li>
      <li className="cursor-pointer hover:text-lg">
        <SidebarItem text="YouTube" startIcon={<YoutubeIcon />} />
      </li>
      <li className="cursor-pointer hover:text-lg">
        <SidebarItem text="Document" startIcon={<DocumentIcon />} />
      </li>
    </ul>
  </div>
</div>

  )
}
