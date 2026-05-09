import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

const medicalConditionsList = [
  "Diabetes",
  "Hypertension",
  "Heart Disease",
  "Asthma",
  "Arthritis",
];

const defaultTasks = [
  { id: 1, label: "Walk 3000 steps", done: false, auto: true },
  { id: 2, label: "Drink water", done: false, auto: false },
  { id: 3, label: "Breathing exercise", done: false, auto: false },
  { id: 4, label: "Mental activity", done: false, auto: false },
  { id: 5, label: "Take medicines", done: false, auto: true },
];

const defaultMeds = [
  {
    id: 1,
    name: "Metformin",
    dose: "500mg",
    schedule: "Morning & Night",
    tabletsLeft: 10,
    dueNow: true,
    missed: false,
  },
  {
    id: 2,
    name: "Atorvastatin",
    dose: "20mg",
    schedule: "Night",
    tabletsLeft: 5,
    dueNow: false,
    missed: true,
  },
];

const defaultAppointments = [
  {
    id: 1,
    date: "2025-12-20",
    doctor: "Dr. Sharma",
    reason: "BP follow-up",
    mode: "offline",
    status: "Upcoming",
  },
  {
    id: 2,
    date: "2025-10-12",
    doctor: "Dr. Gupta",
    reason: "Diabetes review",
    mode: "offline",
    status: "Past",
  },
];

const defaultHistory = [
  {
    id: 1,
    date: "2025-10-12",
    doctor: "Dr. Gupta",
    summary: "Diabetes checkup. A1C slightly high.",
    diagnoses: "Type 2 Diabetes",
    prescriptions: "Metformin 500mg",
  },
  {
    id: 2,
    date: "2025-07-01",
    doctor: "Dr. Sharma",
    summary: "Hypertension follow-up. BP controlled.",
    diagnoses: "Hypertension",
    prescriptions: "Amlodipine 5mg",
  },
];

const INITIAL_PARENT = {
  name: "",
  age: "",
  gender: "",
  photo: "",
  address: "",
  conditions: [],
  allergies: "",
  phone: "",
};

const defaultState = {
  isParentSetup: false,
  parent: INITIAL_PARENT,
  linkedDoctors: [],
  manualDoctors: [],
  medications: defaultMeds,
  insurance: {
    policyNumber: "",
    expiry: "",
    documentName: "",
  },
  preferences: {
    routineReminder: "2m",
    refillAlert: true,
    inactivityHours: 24,
    sosRecipients: { primary: "Adult Child", secondary: "" },
  },
  pin: "",
  tasks: defaultTasks,
  appointments: defaultAppointments,
  history: defaultHistory,
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    if (typeof window === "undefined") return defaultState;
    try {
      const stored = localStorage.getItem("elderCareApp");
      if (stored) return { ...defaultState, ...JSON.parse(stored) };
    } catch {
      // ignore
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      localStorage.setItem("elderCareApp", JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const setParent = (updater) =>
    setState((prev) => ({
      ...prev,
      parent: typeof updater === "function" ? updater(prev.parent) : updater,
    }));

  const setLinkedDoctors = (updater) =>
    setState((prev) => ({
      ...prev,
      linkedDoctors:
        typeof updater === "function" ? updater(prev.linkedDoctors) : updater,
    }));

  const setManualDoctors = (updater) =>
    setState((prev) => ({
      ...prev,
      manualDoctors:
        typeof updater === "function" ? updater(prev.manualDoctors) : updater,
    }));

  const setMedications = (updater) =>
    setState((prev) => ({
      ...prev,
      medications:
        typeof updater === "function" ? updater(prev.medications) : updater,
    }));

  const setInsurance = (updater) =>
    setState((prev) => ({
      ...prev,
      insurance:
        typeof updater === "function" ? updater(prev.insurance) : updater,
    }));

  const setPreferences = (updater) =>
    setState((prev) => ({
      ...prev,
      preferences:
        typeof updater === "function" ? updater(prev.preferences) : updater,
    }));

  const setTasks = (updater) =>
    setState((prev) => ({
      ...prev,
      tasks: typeof updater === "function" ? updater(prev.tasks) : updater,
    }));

  const setAppointments = (updater) =>
    setState((prev) => ({
      ...prev,
      appointments:
        typeof updater === "function" ? updater(prev.appointments) : updater,
    }));

  const setIsParentSetup = (value) =>
    setState((prev) => ({ ...prev, isParentSetup: value }));

  const setPin = (value) => setState((prev) => ({ ...prev, pin: value }));

  const resetApp = () => setState(defaultState);

  const value = {
    ...state,
    medicalConditionsList,
    setParent,
    setLinkedDoctors,
    setManualDoctors,
    setMedications,
    setInsurance,
    setPreferences,
    setTasks,
    setAppointments,
    setIsParentSetup,
    setPin,
    resetApp,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
