import { create } from "zustand";
import { persist } from "zustand/middleware";

type SuscriptionState = {
  //profileId: string | null;
  suscriptionId: string | null;

  //setProfileId: (id: string) => void;
  setSuscriptionId: (id: string) => void;
  reset: () => void;
};

export const useSuscriptionStore = create<SuscriptionState>()(
  persist(
    (set) => ({
      //profileId: null,
      suscriptionId: null,
      name: null,

      // setProfileId: (id) => set({ profileId: id }),
      setSuscriptionId: (id) => set({ suscriptionId: id }),

      reset: () =>
        set({
          //profileId: null,
          suscriptionId: null,
        }),
    }),
    {
      name: "suscription-store", // clave usada en localStorage
    }
  )
);
