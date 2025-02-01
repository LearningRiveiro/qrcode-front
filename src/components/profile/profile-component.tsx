"use client";

import { useState } from "react";
import WhatsappButton from "../button/whatsapp-button";
import { TokenForm } from "./token-form";
import PhoneButton from "../button/phone-button";

interface Profile {
  firstName: string;
  lastName: string;
  age: number;
  code: string;
  emergencyContacts: EmergencyContact[];
}

interface ProfileComponentProps {
  profile: Profile;
}

type EmergencyContact = {
  id: string;
  contactName: string;
  phoneNumber: string;
  relationship: string;
  primary: boolean;
};

interface ProfileComponentProps {
  profile: Profile;
}

const ProfileComponent: React.FC<ProfileComponentProps> = ({ profile }) => {
  const [data] = useState(profile);
  const [phone, setPhone] = useState(data.emergencyContacts[0].phoneNumber);

  const { firstName, lastName, age, emergencyContacts, code } = data;

  const message = `Hola, me conecto con usted por que es contacto de emergencia de:  ${firstName} ${lastName}`;

  return (
    <div className=" mx-auto bg-slate-800 text-white">
      <h1 className="text-center text-3xl font-bold py-5">{` ${firstName} ${lastName}`}</h1>
      <h3 className="text-center text-2xl text-slate-300 py-5">{age} años</h3>
      <p>Por favor comunicate para avisar que está aconteciendo</p>

      <div className="my-5 flex justify-center items-center">
        <select
          className="w-[300px] py-2 px-4 text-white font-bold rounded bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 "
          name="phone"
          onChange={(e) => setPhone(e.target.value)}
        >
          {emergencyContacts.map((contact: EmergencyContact, index: number) => (
            <option
              className="w-[300px] py-2 px-4 text-white font-bold rounded bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              key={contact.id}
              value={contact.phoneNumber}
            >
              {`Contacto ${index + 1}`}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-center items-center gap-5">
        <WhatsappButton phone={phone} message={message} />
        <PhoneButton phone={phone} />
      </div>

      <div className="mt-10">
        <TokenForm code={code} />
      </div>
    </div>
  );
};

export default ProfileComponent;
