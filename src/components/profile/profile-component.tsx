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
    <div className=" bg-slate-800 text-white flex flex-col items-center justify-center  h-full w-full p-3">
      {image && (
        <Image
          src={image}
          alt="profile"
          width={200}
          height={200}
          className="rounded-full"
          priority
        />
      )}

      {firstName && lastName ? (
        <h1 className="text-center text-3xl font-bold py-5">
          {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
        </h1>
      ) : null}
      <h3 className="text-center text-2xl text-slate-300 py-5">{age} años</h3>
      <p>Por favor comunicate para avisar que está aconteciendo</p>

      <div className="my-5 flex justify-center items-center">
        <select
          className="w-[300px] py-2 px-4 text-white font-bold rounded bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          name="phone"
          onChange={(e) => setPhone(e.target.value)}
        >
          {emergencyContacts &&
            emergencyContacts.map(
              (contact: EmergencyContact, index: number) => (
                <option
                  className="w-[300px] py-2 px-4 text-white font-bold rounded bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                  key={contact.id}
                  value={`${contact.areaCode} ${contact.phoneNumber}`}
                >
                  {`Contacto ${index + 1}`}
                </option>
              )
            )}
        </select>
      </div>

      <div className="flex justify-center items-center gap-3">
        <WhatsappButton phone={phone} message={message} />
        <PhoneButton phone={phone} />
      </div>

      <Button
        title="Mas Info"
        variant="primary"
        size="full"
        href={`/helpme/${code}/extended`}
      />
    </div>
  );
};

export default ProfileComponent;
