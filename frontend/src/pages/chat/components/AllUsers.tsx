import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useChatStore from "@/stores/useChatStore";
import { User } from "lucide-react";
import React, { useEffect } from "react";

const AllUsers = () => {
  const { users, fetchUsers, fetchSelectedUser, onlineUsers, userActivity } =
    useChatStore();
  // console.log(onlineUsers)
  // console.log(users);
  useEffect(() => {
    fetchUsers();
    // console.log(users);
  }, [fetchUsers]);
  return (
    <div className="h-full bg-zinc-900 rounded-sm p-2">
      <div className="text-center flex justify-center animate-pulse p-2 gap-2">
        <span className="size-5">
          <User />
        </span>
        <span className="text-xl">
        Friends List
        </span>
      </div>
      {users.map((user) => (
        <div
          onClick={() => fetchSelectedUser(user)}
          className="flex relative items-center gap-2 bg-zinc-800 p-2 rounded-sm cursor-pointer  hover:bg-black"
          key={user._id}
        >
          <div className="relative">
            <Avatar>
              <AvatarImage src={user.imageUrl} />=
            </Avatar>
            {onlineUsers.has(user.clerkId) && (
              <div className="bg-green-700 rounded-full border-black border-2 size-2.5 absolute bottom-0 right-0"></div>
            )}{" "}
          </div>
          <span>{user.fullName}</span>
          <span className="text-gray-500 text-sm">
            {userActivity.get(user?.clerkId)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default AllUsers;
