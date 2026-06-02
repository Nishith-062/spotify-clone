import AllUsers from "./components/AllUsers"
import ChatBox from "./components/ChatBox"

const Chat = () => {
  return (
    <div className="flex justify-center gap-2 h-full items-center">
      <div className="flex-1 h-full">
      <AllUsers/>

      </div>

      <div className="flex-3 h-full">
      <ChatBox/>

      </div>

    </div>
  )
}

export default Chat