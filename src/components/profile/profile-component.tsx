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
  profile: Profile | null;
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

  const { firstName, lastName, age, emergencyContacts, image } = data || {};
  const message = `Hola, me conecto con usted porque es contacto de emergencia de:  ${firstName} ${lastName}`;

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 sm:p-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-md w-full bg-gray-50 dark:bg-gray-800 shadow-2xl rounded-xl p-6 sm:p-8 space-y-6 border border-gray-200 dark:border-gray-700 ">
        
        {/* Imagen del perfil */}
        <div className="flex justify-center">
          {image && (
            <Image
              src={image}
              alt="profile"
              width={150}
              height={150}
              className="rounded-full border-4 border-blue-500 shadow-lg"
              priority
            />
          )}
        </div>

        {/* Nombre y edad */}
        {firstName && lastName && (
          <h1 className="text-center text-3xl font-extrabold text-blue-600 dark:text-sky-400">
            {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
          </h1>
        )}
        <h3 className="text-center text-xl font-semibold text-gray-900 dark:text-gray-100">{age} años</h3>

        {/* Instrucción */}
        <p className="text-center text-sm text-gray-700 dark:text-gray-300 border-t pt-4">
          Por favor, selecciona un contacto para comunicarte de inmediato y avisar lo que acontece.
        </p>

        {/* Selector de Contacto */}
        <div className="flex justify-center">
          {emergencyContacts && emergencyContacts.length > 0 ? (
            <select
              className="w-full py-3 px-4 text-gray-900 dark:text-gray-100 font-semibold rounded-lg bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none transition-colors"
              name="phone"
              onChange={(e) => setPhone(e.target.value)}
              value={phone}
            >
              {emergencyContacts.map((contact: EmergencyContact) => (
                <option
                  key={contact.id}
                  value={`${contact.areaCode}${contact.phoneNumber}`}
                  className="bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  {contact.contactName} ({contact.relationship})
                </option>
              ))}
            </select>
          ) : (
            <p className="text-center text-red-500 font-medium">
              No hay contactos de emergencia registrados.
            </p>
          )}
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <WhatsappButton phone={phone} message={message} />
          <PhoneButton phone={phone} />
        </div>

        {/* Botón Datos Médicos */}
        <div className="pt-4">
          <Button
            title="Acceder a Datos Médicos (Requiere PIN)"
            variant="secondary"
            size="full"
            href={`/helpme/${code}/extended`}
            className="text-white bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-600"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
