import { getProfileByCode } from "@/actions/profile-action";
import GeolocationHandler from "@/components/escaneos/GeolocationHandler";
import ProfileComponent from "@/components/profile/profile-component";

const Page = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;

  const profile = await getProfileByCode(code);
  
  // Se usa card-bg para la tarjeta de mensaje de estado
  const statusMessageClass = "text-center text-3xl font-bold p-10 bg-card-bg text-foreground rounded-xl shadow-xl";

  if (profile.error) {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen min-h-screen bg-background text-foreground">
        <h3 className={statusMessageClass}>
          No se encontró el perfil
        </h3>
      </div>
    );
  }

  if (profile.status.status === "EXPIRED") {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen min-h-screen bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil tiene la suscripción expirada
        </h3>
      </div>
    );
  }

  if (profile.qrcode.isBlocked) {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen min-h-screen bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil está bloqueado por falta de pago
        </h3>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-screen bg-background text-foreground">
      <GeolocationHandler profileId={profile.id} />
      <ProfileComponent profile={profile} code={code} />
    </div>
  );
};

export default Page;
