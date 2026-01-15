'use client';

import { createContext, useState, ReactNode } from 'react';

type BirthdayContextType = {
  birthdayMode: boolean;
  setBirthdayMode: (mode: boolean) => void;
};

export const BirthdayContext = createContext<BirthdayContextType>({
  birthdayMode: false,
  setBirthdayMode: () => {},
});

export const BirthdayProvider = ({ children }: { children: ReactNode }) => {
  const [birthdayMode, setBirthdayMode] = useState(false);

  return (
    <BirthdayContext.Provider value={{ birthdayMode, setBirthdayMode }}>
      {children}
    </BirthdayContext.Provider>
  );
};
