import { findProfileByCode } from "@/actions/profile-action";
import ProfileComponent from "@/components/profile/profile-component";

const Page = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;

  const profile = await findProfileByCode(code);

  return (
    <div className="container mx-auto flex flex-col justify-start items-center w-screen mt-10">
      <ProfileComponent profile={profile} code={code} />
    </div>
  );
};

export default Page;
