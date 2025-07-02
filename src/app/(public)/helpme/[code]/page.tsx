import { getProfileByCode } from "@/actions/profile-action";
import GeolocationHandler from "@/components/escaneos/GeolocationHandler";
import ProfileComponent from "@/components/profile/profile-component";

const Page = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;

  const profile = await getProfileByCode(code);

  return (
    <div className="container mx-auto flex flex-col justify-start items-center w-screen mt-10">
      <GeolocationHandler profileId={profile.id} />
      <ProfileComponent profile={profile} code={code} />
    </div>
  );
};

export default Page;
