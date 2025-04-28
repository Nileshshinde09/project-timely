"use client";
import { useRef } from "react";
import { AppStore, store } from "@/store/store";
import { Provider } from "react-redux";
const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const storeRef = useRef<AppStore>(null);
  if (!storeRef.current) {
    storeRef.current = store();
  }
  return (
    <>
      <Provider store={storeRef.current}>{children}</Provider>
    </>
  );
};

export default AppProvider;
