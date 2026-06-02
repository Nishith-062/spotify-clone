import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Outlet } from "react-router-dom";
import LeftSidebar from "./components/LeftSidebar";
import FriendsActivity from "./components/FriendsActivity";
import AudioPlayer from "@/components/AudioPlayer";
import PlayBackControls from "./components/PlayBackControls";
import { useEffect, useState } from "react";

const MainLayout = () => {
  const [isMobile,setIsMobile]=useState(false)
  useEffect(()=>{
    const checkMobile=()=>{
      setIsMobile(window.innerWidth<768)
    }
    checkMobile()
    window.addEventListener('resize',checkMobile)
    return ()=>window.removeEventListener('resize',checkMobile)

  },[])

  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <ResizablePanelGroup
        orientation="horizontal"
        className="flex-1 h-[70vh] overflow-hidden p-2"
      >
        {" "}
        <AudioPlayer />
        {/* left sidebar */}
        <ResizablePanel
          defaultSize={20}
          minSize={isMobile ? 0 : 10}
          maxSize={250}
        >
          <LeftSidebar />
        </ResizablePanel>
        <ResizableHandle className="w-2 bg-black rounded-lg transition-colors" />
        {/*  main content*/}
        <ResizablePanel className="h-[70vh]" defaultSize={isMobile ? 80 : 60}>
          <Outlet  />
        </ResizablePanel>
        
                {/* right side */}

{!isMobile && (<><ResizableHandle className="w-2 bg-black rounded-lg transition-colors" />
        <ResizablePanel
          defaultSize={20}
          minSize={0}
          maxSize={250}
          collapsedSize={0}
        >
          <FriendsActivity />
        </ResizablePanel>
        </>)}
      </ResizablePanelGroup>
      <PlayBackControls />
    </div>
  );
};

export default MainLayout;
