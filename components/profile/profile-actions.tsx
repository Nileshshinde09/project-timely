"use client";
import { Button } from "@/components/ui/button";
import { ExtendedUserData } from "@/services/user.service";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { MdAdminPanelSettings } from "react-icons/md";
export default function ProfileActions({ user }: { user: ExtendedUserData }) {
  const router = useRouter();
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/auth/signin" });
  };

  const handleChangePassword = () => {
    router.push("/auth/change-password");
  };
  const handleForgotPassword = () => {
    router.push("/auth/send-forgot-password-mail");
  };
  const handleAdminPanel = () => {
    router.push("/admin/users");
  };
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="destructive"
          className="flex items-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 border-0"
          onClick={handleSignOut}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </Button>
        {!user.isOAuth && (
          <>
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-green-500/10 text-green-500 hover:text-green-500 hover:bg-green-500/20 border-0"
              onClick={handleChangePassword}
            >
              <span>Change Password</span>
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-blue-500/10 text-blue-500 hover:text-blue-500 hover:bg-blue-500/20 border-0"
              onClick={handleForgotPassword}
            >
              <span>Forgot Password</span>
            </Button>
          </>
        )}
        {user && user.isAdmin && (
          <Button
            variant="outline"
            className="flex items-center gap-2 bg-blue-500/10 text-blue-500 hover:text-blue-500 hover:bg-blue-500/20 border-0"
            onClick={handleAdminPanel}
          >
            <MdAdminPanelSettings />
            <span>Admin Panel</span>
          </Button>
        )}
      </div>
    </div>
  );
}
