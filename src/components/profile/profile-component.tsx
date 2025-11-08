"use client";

import { useState } from "react";
import WhatsappButton from "../button/whatsapp-button";
import PhoneButton from "../button/phone-button";
import Button from "../button/Button";
import Image from "next/image";
import { capitalizeFirstLetter } from "@/lib/utils";

interface Profile {
  firstName: string;
  lastName: string;
  age: number;
  code: string;
  emergencyContacts: EmergencyContact[];
  image: string;
}

interface ProfileComponentProps {
  profile: Profile | null; // Allow profile to be null
  code: string;
}

type EmergencyContact = {
  id: string;
  contactName: string;
  areaCode: string;
  phoneNumber: string;
  relationship: string;
  primary: boolean;
};

const ProfileComponent: React.FC<ProfileComponentProps> = ({
  profile,
  code,
}) => {
  const [data] = useState(profile);
  const [phone, setPhone] = useState<string>(
    data && data.emergencyContacts && data.emergencyContacts.length > 0
      ? data.emergencyContacts[0].areaCode +
          data.emergencyContacts[0].phoneNumber
      : ""
  );

  const { firstName, lastName, age, emergencyContacts, image } = data || {}; // Default to empty object

  const message = `Hola, me conecto con usted porque es contacto de emergencia de:  ${firstName} ${lastName}`;

  return (
    <div className="bg-background text-foreground flex flex-col items-center justify-center min-h-screen w-full p-6 sm:p-10">
      <div className="max-w-md w-full bg-card-bg shadow-2xl rounded-xl p-6 sm:p-8 space-y-6 border border-gray-200 dark:border-gray-700">
        
        {/* Imagen del perfil */}
        <div className="flex justify-center">
            {image && (
                <Image
                    src={image}
                    alt="profile"
                    width={150}
                    height={150}
                    className="rounded-full border-4 border-primary-blue shadow-lg"
                    priority
                />
            )}
        </div>

        {/* Información Básica */}
        {firstName && lastName ? (
          <h1 className="text-center text-3xl font-extrabold text-primary-blue dark:text-sky-400">
            {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
          </h1>
        ) : null}
        <h3 className="text-center text-xl text-gray-600 dark:text-gray-300 font-semibold">{age} años</h3>
        
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 border-t pt-4">
          Por favor, selecciona un contacto para comunicarte de inmediato y avisar lo que acontece.
        </p>

        {/* Selector de Contacto de Emergencia */}
        <div className="flex justify-center">
          {emergencyContacts && emergencyContacts.length > 0 ? (
             <select
                className="w-full py-3 px-4 text-white font-semibold rounded-lg bg-primary-blue/90 hover:bg-primary-blue focus:outline-none focus:ring-2 focus:ring-sky-400 appearance-none transition-colors dark:bg-secondary-blue dark:hover:bg-cyan-600"
                name="phone"
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
              >
                {emergencyContacts.map(
                  (contact: EmergencyContact, index: number) => (
                    <option
                      key={contact.id}
                      value={`${contact.areaCode}${contact.phoneNumber}`}
                      className="bg-gray-700 text-white"
                    >
                      {contact.contactName} ({contact.relationship})
                    </option>
                  )
                )}
              </select>
          ) : (
             <p className="text-center text-red-500 font-medium">
                No hay contactos de emergencia registrados.
             </p>
          )}
        </div>

        {/* Botones de Acción */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <WhatsappButton phone={phone} message={message} />
          <PhoneButton phone={phone} />
        </div>

        {/* Botón para Información Extendida (requiere PIN) */}
        <div className="pt-4">
            <Button
              title="Acceder a Datos Médicos (Requiere PIN)"
              variant="secondary"
              size="full"
              href={`/helpme/${code}/extended`}
              className="text-white bg-secondary-blue hover:bg-cyan-700"
            />
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
