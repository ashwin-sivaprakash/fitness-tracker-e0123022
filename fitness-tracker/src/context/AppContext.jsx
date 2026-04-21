import React, { createContext, useContext, useReducer, useEffect } from "react";
import { AppReducer, initialState } from "../reducer/AppReducer";
import { getToken, getDataset } from "../services/api";
import { cleanActivities } from "../utils/CleanData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getToken();
        const { token, dataUrl } = result;
        if (!token || !dataUrl) throw new Error("Invalid token response");
        const raw = await getDataset(token, dataUrl);
        const cleaned = cleanActivities(raw);
        dispatch({ type: "SET_ACTIVITIES", payload: cleaned });
      } catch (err) {
        console.error("Fetch failed:", err);
        dispatch({ type: "SET_ERROR", payload: err.message || "Failed to load data" });
      }
    };
    fetchData();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);