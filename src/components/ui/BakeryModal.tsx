import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, CheckCircle2, Calendar, Clock, User, Phone, ShoppingBag, Plus, Minus } from "lucide-react";

export const BakeryModal: React.FC = () => {
  const { isBakeryOpen, setIsBakeryOpen, translations, showToast } = useApp();

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bakeryItem, setBakeryItem] = useState("French Butter Croissant");
  const [quantity, setQuantity] = useState(2);
  const [notes, setNotes] = useState("");

  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [submittedId, setSubmittedId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available fresh items to choose from
  const bakeryItems = [
    { value: "French Butter Croissant", label: "French Butter Croissant / Френски маслокроасан" },
    { value: "Sourdough Country Bread", label: "Sourdough Country Bread / Ръчен квасен хляб" },
    { value: "Bulgarian Banitsa with Cheese", label: "Bulgarian Banitsa with Cheese / Класическа баница със сирене" },
    { value: "Chocolate Chip Muffin", label: "Chocolate Chip Muffin / Шоколадов мъфин" },
    { value: "Apple Cinnamon Danish", label: "Apple Cinnamon Danish / Ябълков датски сладкиш" },
  ];

  // Disable body scroll when open and handle ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsBakeryOpen(false);
      }
    };

    if (isBakeryOpen) {
      window.addEventListener("keydown", handleKeyDown);
      // Auto-set default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().split("T")[0]);
      setTime("09:00");
    } else {
      if (success) {
        setName("");
        setPhone("");
        setNotes("");
        setQuantity(2);
        setSuccess(false);
        setSubmittedId("");
      }
      setError("");
      setValidationErrors({});
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isBakeryOpen, success]);

  const handlePhoneChange = (val: string) => {
    let sanitized = val.replace(/[^\d\s\-+]/g, "");
    if (sanitized.includes("+")) {
      const hasLeadingPlus = sanitized.startsWith("+");
      sanitized = sanitized.replace(/\+/g, "");
      if (hasLeadingPlus) {
        sanitized = "+" + sanitized;
      }
    }
    setPhone(sanitized);
    if (validationErrors.phone) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.phone;
        return copy;
      });
    }
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (validationErrors.name) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.name;
        return copy;
      });
    }
  };

  const handleDateChange = (val: string) => {
    setDate(val);
    if (validationErrors.date) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.date;
        return copy;
      });
    }
  };

  const handleTimeChange = (val: string) => {
    setTime(val);
    if (validationErrors.time) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.time;
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (phone.trim().replace(/[^\d]/g, "").length < 6) {
      newErrors.phone = "At least 6 digits required";
    }
    if (!date) {
      newErrors.date = "Date is required";
    }
    if (!time) {
      newErrors.time = "Time is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      setError(translations.reserveValidationErr || "Please fill out all required fields correctly.");
      return;
    }

    setValidationErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/bakery-preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          pickupDate: date,
          pickupTime: time,
          bakeryItem,
          quantity,
          notes,
        }),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(resData.error || "Failed to submit bakery preorder.");
      }

      setSubmittedId(resData.id || "BP-001");
      setSuccess(true);
      showToast("Bakery pre-order submitted successfully!", "success");
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      showToast(err.message || "Pre-order failed.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isBakeryOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBakeryOpen(false)}
            className="absolute inset-0 bg-brand-olive-dark/45 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            id="bakery-preorder-modal"
            initial={{ y: "100%", opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: "100%", opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative w-full max-w-lg bg-brand-stone-light sm:rounded-[2.5rem] rounded-t-[2.5rem] shadow-2xl border-t border-brand-olive-dark/10 overflow-hidden z-10 flex flex-col max-h-[90vh] sm:max-h-[85vh]"
          >
          {/* Mobile handlebar indicator */}
          <div className="block sm:hidden absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1 bg-brand-olive-dark/15 rounded-full z-20" />

          {/* Close button */}
          <button
            id="close-bakery-modal"
            onClick={() => setIsBakeryOpen(false)}
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-white/90 text-brand-olive-dark shadow hover:bg-white transition-colors border border-brand-olive-dark/5"
            aria-label={translations.closeBtn}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Header */}
          <div className="px-6 pt-8 pb-4 border-b border-brand-stone-medium flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-brand-olive-light flex items-center justify-center mb-2.5">
              <ShoppingBag className="w-5 h-5 text-brand-olive-dark" />
            </div>
            <h3 className="font-serif font-bold text-xl text-brand-olive-dark">
              {translations.bakeryTitle}
            </h3>
            <p className="font-sans text-[11px] text-brand-olive-medium font-medium uppercase tracking-wider mt-1">
              Freshly Baked For Your Morning
            </p>
          </div>

          {/* Scrollable Workspace */}
          <div className="overflow-y-auto no-scrollbar p-6">
            <AnimatePresence mode="wait">
              {!success ? (
                /* FORM VIEW */
                <motion.form
                  key="bakery-form"
                  id="bakery-order-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl text-center">
                      {error}
                    </div>
                  )}

                  {/* Bakery Item Choice */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.bakeryItemLabel} *
                    </label>
                    <select
                      id="bakery-item-select"
                      value={bakeryItem}
                      onChange={(e) => setBakeryItem(e.target.value)}
                      className="w-full px-4 h-[44px] bg-white border border-brand-olive-dark/10 rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none focus:border-brand-gold appearance-none transition-colors"
                    >
                      {bakeryItems.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity Selector */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.bakeryQuantity} *
                    </label>
                    <div className="flex bg-white border border-brand-olive-dark/10 rounded-xl overflow-hidden divide-x divide-brand-olive-dark/5 p-1 w-32 justify-between">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-1.5 text-xs font-bold text-brand-olive-medium hover:text-brand-olive-dark active:scale-95 transition-all"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 py-1.5 text-xs font-bold text-brand-charcoal flex items-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.min(24, quantity + 1))}
                        className="px-3 py-1.5 text-xs font-bold text-brand-olive-medium hover:text-brand-olive-dark active:scale-95 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Pickup Date & Time Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.bakeryPickupDate} *
                      </label>
                      <input
                        id="bakery-date-input"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => handleDateChange(e.target.value)}
                        className={`w-full px-4 h-[44px] bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors ${
                          validationErrors.date ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                        }`}
                      />
                      {validationErrors.date && (
                        <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                          {validationErrors.date}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.bakeryPickupTime} *
                      </label>
                      <input
                        id="bakery-time-input"
                        type="time"
                        required
                        value={time}
                        onChange={(e) => handleTimeChange(e.target.value)}
                        className={`w-full px-4 h-[44px] bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors ${
                          validationErrors.time ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                        }`}
                      />
                      {validationErrors.time && (
                        <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                          {validationErrors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Customer Name */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.reserveName} *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                      <input
                        id="bakery-name-input"
                        type="text"
                        required
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className={`w-full pl-10 pr-4 h-[44px] bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors ${
                          validationErrors.name ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                        }`}
                      />
                    </div>
                    {validationErrors.name && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                        {validationErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.reservePhone} *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                      <input
                        id="bakery-phone-input"
                        type="tel"
                        required
                        placeholder="+359 88..."
                        value={phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className={`w-full pl-10 pr-4 h-[44px] bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors ${
                          validationErrors.phone ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                        }`}
                      />
                    </div>
                    {validationErrors.phone && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                        {validationErrors.phone}
                      </p>
                    )}
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.bakeryNotes}
                    </label>
                    <textarea
                      id="bakery-notes-input"
                      rows={2}
                      placeholder="e.g., Sliced bread, butter on the side..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3 bg-white border border-brand-olive-dark/10 rounded-xl text-xs text-brand-charcoal font-medium focus:outline-none focus:border-brand-gold resize-none"
                    />
                  </div>

                  {/* Submit Trigger */}
                  <button
                    id="submit-bakery-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-4 bg-brand-olive-dark hover:bg-brand-olive-medium text-brand-stone-light text-xs md:text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all select-none mt-4 flex items-center justify-center gap-1.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed border border-brand-gold/15 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-brand-gold border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                    )}
                    <span>{isSubmitting ? "Sending..." : translations.bakerySubmit}</span>
                  </button>
                </motion.form>
              ) : (
                /* SUCCESS VIEW */
                <motion.div
                  key="bakery-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center py-6 space-y-5"
                >
                  <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600 animate-bounce" />
                  </div>

                  <h4 className="font-serif font-bold text-xl text-brand-olive-dark leading-snug">
                    {translations.bakerySuccessTitle}
                  </h4>

                  <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed max-w-xs font-medium">
                    {translations.bakerySuccessDesc}
                  </p>

                  {/* Receipt Preview Card */}
                  <div className="w-full p-4 rounded-2xl bg-white border border-brand-olive-dark/5 text-left space-y-2.5 shadow-sm font-sans text-xs font-medium">
                    <div className="flex justify-between pb-2 border-b border-brand-stone-medium font-bold text-brand-olive-dark">
                      <span>Order Reference</span>
                      <span className="font-mono text-[10px] text-brand-gold uppercase">{submittedId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Ordered Item</span>
                      <span className="text-brand-charcoal font-bold">{bakeryItem}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Quantity</span>
                      <span className="text-brand-charcoal font-bold">{quantity} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Pickup Schedule</span>
                      <span className="text-brand-charcoal font-bold">{date} @ {time}</span>
                    </div>
                  </div>

                  <button
                    id="bakery-success-close-btn"
                    onClick={() => setIsBakeryOpen(false)}
                    className="py-3 px-8 bg-brand-stone-medium/70 text-brand-olive-dark text-xs font-bold rounded-xl transition-all"
                  >
                    {translations.closeBtn}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
};
