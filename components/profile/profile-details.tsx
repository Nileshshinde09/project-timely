"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Camera, Trash2 } from "lucide-react";
import ProfileImageUpload from "./profile-image-upload";
import { useRouter } from "next/navigation";
import { useToast } from "react-aria";
import axios from "axios";

interface User {
  name: string | null | undefined;
  email: string | null | undefined;
  username: string | null | undefined;
  image: string | null | undefined;
}

interface ProfileDetailsProps {
  user: User;
}

export default function ProfileDetails({ user }: ProfileDetailsProps) {
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [currentImage, setCurrentImage] = useState(user.image || "");
  const router = useRouter();
  const getInitials = () => {
    if (user.name) return user.name.charAt(0);
    if (user.username) return user.username.charAt(0);
    if (user.email) return user.email.charAt(0);
    return "U";
  };
  const handleUploadImage = async (imageUrl: string) => {
    setCurrentImage(imageUrl);
    setIsEditingImage(false);
  };
  const handleDeleteImage = async () => {
    const response = await axios.delete("/api/user");
    if (response.data.success) setCurrentImage("");
  };
  const handleNavigate = (url: string) => {
    router.push(url);
  };
  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex flex-col items-center gap-3">
        <div className="relative group">
          <Avatar className="h-32 w-32 border-2 border-[#1c1c1c] bg-[#1c1c1c]">
            <AvatarImage src={currentImage} alt={user.name || "User"} />
            <AvatarFallback className="bg-[#1c1c1c] text-[#6957E1] text-4xl">
              {getInitials()}
            </AvatarFallback>
          </Avatar>

          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full bg-[#1a1a1a]/80 hover:bg-[#6957E1]/90 border-0"
                onClick={() => setIsEditingImage(true)}
              >
                <Camera size={18} />
              </Button>
              {currentImage && (
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-[#1a1a1a]/80 hover:bg-red-500/90 border-0"
                  onClick={handleDeleteImage}
                >
                  <Trash2 size={18} />
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="text-sm dark:text-gray-300 text-gray-700">
          Click to change profile image
        </div>
      </div>

      <div className="flex-1 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-1 text-appBlack dark:text-appLightWhite">
            {user.name || "Set your name"}
          </h2>
          <p className="text-[#6957E1]">@{user.username || "username"}</p>
          <p className="dark:text-gray-300 text-gray-700">{user.email}</p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium dark:text-gray-300 text-gray-700">
            ACCOUNT DETAILS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg dark:bg-[#1c1c1c] bg-appWhite border border-border hover:bg-muted">
              <div className="text-sm dark:text-gray-300 text-gray-700">
                Full Name
              </div>
              <div className="flex justify-between items-center mt-1 text-appBlack dark:text-appLightWhite">
                <div>{user.name || "Not set"}</div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#6957E1] hover:text-[#8575e9] hover:bg-[#6957E1]/10"
                >
                  Edit
                </Button>
              </div>
            </div>

            <div className="p-4 rounded-lg dark:bg-[#1c1c1c] bg-appWhite border border-border hover:bg-muted">
              <div className="text-sm dark:text-gray-300 text-gray-700">
                Username
              </div>
              <div className="flex justify-between items-center mt-1 text-appBlack dark:text-appLightWhite">
                <div>@{user.username || "username"}</div>
                <Button
                  onClick={() => handleNavigate("/auth/set-username")}
                  variant="ghost"
                  size="sm"
                  className="text-[#6957E1] hover:text-[#8575e9] hover:bg-[#6957E1]/10"
                >
                  Change
                </Button>
              </div>
            </div>

            <div className="p-4 rounded-lg dark:bg-[#1c1c1c] bg-appWhite border border-border hover:bg-muted">
              <div className="text-sm dark:text-gray-300 text-gray-700">
                Email Address
              </div>
              <div className="flex justify-between items-center mt-1 text-appBlack dark:text-appLightWhite">
                <div>{user.email}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isEditingImage && (
        <ProfileImageUpload
          onClose={() => setIsEditingImage(false)}
          onUpload={handleUploadImage}
        />
      )}
    </div>
  );
}
