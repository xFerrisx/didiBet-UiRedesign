import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const BetSlipContext = createContext(null);

export const useBetSlip = () => useContext(BetSlipContext);

export function BetSlipProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [stake, setStake] = useState(20000);
  const [boost, setBoost] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  const toggleItem = useCallback((item) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) return prev.filter((i) => i.id !== item.id);
      return [...prev, item];
    });
    setOpen(true);
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const isSelected = useCallback((id) => items.some((i) => i.id === id), [items]);

  const totalOdds = useMemo(
    () => items.reduce((acc, item) => acc * item.odds, 1),
    [items]
  );

  const effectiveOdds = totalOdds * (boost && items.length > 1 ? 1.1 : 1);
  const potential = Math.round(stake * effectiveOdds);

  const notify = useCallback((message) => setToast(message), []);

  const value = {
    items,
    open,
    setOpen,
    stake,
    setStake,
    boost,
    setBoost,
    toggleItem,
    removeItem,
    isSelected,
    totalOdds,
    effectiveOdds,
    potential,
    clear: () => setItems([]),
    toast,
    notify,
  };

  return <BetSlipContext.Provider value={value}>{children}</BetSlipContext.Provider>;
}
