import { getProfileByCode } from "@/actions/profile-action";
import GeolocationHandler from "@/components/escaneos/GeolocationHandler";
import ProfileComponent from "@/components/profile/profile-component";

const Page = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;

  const profile = await getProfileByCode(code);

  console.log(profile);

  if (profile.error) {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen ">
        <h3 className="text-center text-3xl font-bold">
          No se encontro el perfil
        </h3>
      </div>
    );
  }

  if (profile.status.status === "EXPIRED") {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen ">
        <h3 className="text-center text-3xl font-bold">
          Este perfil tiene la suscripción expirada
        </h3>
      </div>
    );
  }

  if (profile.qrcode.isBlocked) {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen ">
        <h3 className="text-center text-3xl font-bold">
          Este perfil está bloqueado por falta de pago
        </h3>
      </div>
    );
  }

  return (
    <div className=" flex flex-col justify-start items-center w-full h-full mt-10">
      <GeolocationHandler profileId={profile.id} />
      <ProfileComponent profile={profile} code={code} />
    </div>
  );
};

export default Page;
