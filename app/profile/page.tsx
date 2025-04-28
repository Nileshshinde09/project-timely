import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import ProfileHeader from "@/components/profile/profile-header";
import ProfileDetails from "@/components/profile/profile-details";
import ProfileActions from "@/components/profile/profile-actions";
import { getUserData } from "@/services/user.service";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;
  const user = await getUserData(session.user.id as string)
if(user)
  return (
    <>
      <div className="relative flex justify-center items-center min-h-screen dark:bg-[#101010] bg-appLightWhite text-white">
        <div className="z-20 container py-10 mx-auto max-w-4xl">
          <ProfileHeader />
          <div className="dark:bg-[#1a1a1a] bg-appLightWhite rounded-xl shadow-inner dark:border-4 dark:border-zinc-800 border-border p-8 mt-6">
            <ProfileDetails
              user={{
                name: user.name,
                email: user.email,
                username: user.username,
                image: user.image,
              }}
            />
            <div className="mt-8 pt-6 border-t border-[#1c1c1c]">
              <ProfileActions user={user} />
            </div>
          </div>
        </div>
        {/* <div className="z-0 absolute container mt-[3.9rem] h-[30rem] rounded-2xl max-sm:hidden  mx-auto max-w-4xl bg-appPurple  dark:blur-0 blur" /> */}
      </div>
      {/* <EditNameForm 
      currentName={session.user.name}
      /> */}
    </>
  );
}
