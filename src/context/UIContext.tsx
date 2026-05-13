import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UIContextType {
  isHeaderHidden: boolean;
  setIsHeaderHidden: (isHidden: boolean) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);

  return (
    <UIContext.Provider value={{ 
      isHeaderHidden,
      setIsHeaderHidden
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};
