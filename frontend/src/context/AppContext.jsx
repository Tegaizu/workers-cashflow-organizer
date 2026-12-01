import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext();

const defaultShift = {
  date: "",
  receptionist: "",
  openingCash: 200,
  actualClosingCash: ""
};

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [shift, setShift] = useState(defaultShift);
  const [transactions, setTransactions] = useState([]);
  const [shiftHistory, setShiftHistory] = useState([]);

  function login(user) {
    setCurrentUser(user);

    setShift((prev) => ({
      ...prev,
      receptionist: user.fullName
    }));
  }

  function logout() {
    setCurrentUser(null);
  }

  function saveShift(data) {
    setShift((prev) => ({
      ...prev,
      ...data
    }));
  }

  function addTransaction(transaction) {
    const newTransaction = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      recordedBy: currentUser?.fullName || "Unknown",
      ...transaction
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  }

  function removeTransaction(id) {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  }

  function startNewShift() {
    const hasUsefulShiftData =
      shift.date ||
      shift.receptionist ||
      Number(shift.openingCash) !== 200 ||
      shift.actualClosingCash !== "" ||
      transactions.length > 0;

    if (hasUsefulShiftData) {
      const archivedShift = {
        id: crypto.randomUUID(),
        archivedAt: new Date().toISOString(),
        shift: {
          ...shift
        },
        transactions: [...transactions]
      };

      setShiftHistory((prev) => [archivedShift, ...prev]);
    }

    setShift({
      date: "",
      receptionist: currentUser?.fullName || "",
      openingCash: 200,
      actualClosingCash: ""
    });

    setTransactions([]);
  }

  const totals = useMemo(() => {
    const payIns = transactions
      .filter((t) => t.type === "payin")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const workerPayments = transactions
      .filter((t) => t.type === "worker")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const openingCash = Number(shift.openingCash || 0);
    const expectedClosingCash = openingCash + payIns - expenses - workerPayments;

    return {
      openingCash,
      payIns,
      expenses,
      workerPayments,
      expectedClosingCash
    };
  }, [transactions, shift.openingCash]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        shift,
        saveShift,
        transactions,
        addTransaction,
        removeTransaction,
        totals,
        startNewShift,
        shiftHistory
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}