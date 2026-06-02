import {
  SignedIn,
  SignedOut,
  SignOutButton,
  UserButton,
} from "@clerk/clerk-react";
import { LayoutDashboardIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SignInOAuthButtons from "./SignInOAuthButtons";
import useAuthStore from "@/stores/useAuthStore";

const Topbar = () => {
  const { isAdmin } = useAuthStore();
  // console.log(isAdmin);
  return (
    <div className="flex rounded-t-md items-center justify-between p-4 sticky top-0 bg-zinc-900/75 backdrop-blur-md z-10">
      <div className="flex gap-2 items-center justify-center">
        <div className="size-10 animate-pulse">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png"
            alt=""
          />
        </div>
        <span className="text-xl font-bold">Spotify</span>
      </div>
      <div className="flex gap-2">
        <div className="flex items-center gap-2">
          {isAdmin && (
            <Link
              className="flex bg-zinc-950 p-2 rounded-sm items-center"
              to={"/admin"}
            >
              <LayoutDashboardIcon className="size-4 mr-2" />
              Admin Dashboard
            </Link>
          )}
        </div>

        <UserButton />

        <SignedOut>
          <SignInOAuthButtons />
        </SignedOut>
      </div>
    </div>
  );
};

export default Topbar;
