import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, CheckCircle2, User, Phone, Cake, Image as ImageIcon, Plus, Minus, FileImage } from "lucide-react";

export const CakeModal: React.FC = () => {
  const { isCakeOpen, setIsCakeOpen, translations, showToast } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [cakeSize, setCakeSize] = useState("Medium (20cm)");
  const [portions, setPortions] = useState(8);
  const [flavour, setFlavour] = useState("Velvet Chocolate & Cherry");
  const [decoration, setDecoration] = useState("");
  const [notes, setNotes] = useState("");
  const [referenceImage, setReferenceImage] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [submittedId, setSubmittedId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cakeSizes = ["Small (16cm)", "Medium (20cm)", "Large (24cm)", "Two-Tier / Двуетажна"];
  const flavours = [
    "Velvet Chocolate & Cherry (Какао, шоколад и вишна)",
    "Vanilla Raspberry & Cream (Класическа ванилия с малина)",
    "Salted Caramel & Pecan (Солен карамел и пекан)",
    "Pistachio & White Chocolate (Шамфъстък и бял шоколад)",
    "Coconut & Passion Fruit (Кокос и маракуя)"
  ];

  // Disable body scroll when open and handle ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCakeOpen(false);
      }
    };

    if (isCakeOpen) {
      window.addEventListener("keydown", handleKeyDown);
      // Auto-set default date to 3 days from now
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + 3);
      setDate(targetDate.toISOString().split("T")[0]);
    } else {
      if (success) {
        setName("");
        setPhone("");
        setDecoration("");
        setNotes("");
        setPortions(8);
        setReferenceImage(null);
        setSuccess(false);
        setSubmittedId("");
      }
      setError("");
      setValidationErrors({});
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCakeOpen, success]);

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

  const handleDecorationChange = (val: string) => {
    setDecoration(val);
    if (validationErrors.decoration) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.decoration;
        return copy;
      });
    }
  };

  const handlePortionsChange = (val: number) => {
    setPortions(val);
    if (val <= 12 && validationErrors.portions) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.portions;
        return copy;
      });
    }
  };

  // Handle reference image selection & base64 encoding
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reject files larger than 2MB
    if (file.size > 2 * 1024 * 1024) {
      setError("Image size exceeds 2MB limit. Please choose a smaller file.");
      showToast("File size too large (max 2MB)", "error");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setReferenceImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeSelectedImage = () => {
    setReferenceImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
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
    if (!decoration.trim()) {
      newErrors.decoration = "Decoration details are required";
    }
    if (portions > 12) {
      newErrors.portions = "Maximum of 12 cake portions is allowed";
    }

    if (Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      setError(portions > 12 ? "Maximum of 12 cake portions is allowed" : (translations.reserveValidationErr || "Please fill out all required fields correctly."));
      return;
    }

    setValidationErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/custom-cake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          eventDate: date,
          cakeSize,
          portions,
          flavour,
          decoration,
          notes,
          referenceImage, // Base64 data string
        }),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(resData.error || "Failed to submit custom cake request.");
      }

      setSubmittedId(resData.id || "CC-001");
      setSuccess(true);
      showToast("Custom cake request sent successfully!", "success");
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      showToast(err.message || "Cake request failed.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isCakeOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCakeOpen(false)}
            className="absolute inset-0 bg-brand-olive-dark/45 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            id="custom-cake-modal"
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
            id="close-cake-modal"
            onClick={() => setIsCakeOpen(false)}
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-white/90 text-brand-olive-dark shadow hover:bg-white transition-colors border border-brand-olive-dark/5"
            aria-label={translations.closeBtn}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Header */}
          <div className="px-6 pt-8 pb-4 border-b border-brand-stone-medium flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-brand-olive-light flex items-center justify-center mb-2.5">
              <Cake className="w-5 h-5 text-brand-olive-dark" />
            </div>
            <h3 className="font-serif font-bold text-xl text-brand-olive-dark">
              {translations.cakeTitle}
            </h3>
            <p className="font-sans text-[11px] text-brand-olive-medium font-medium uppercase tracking-wider mt-1">
              Boutique Confectionery Design
            </p>
          </div>

          {/* Scrollable Workspace */}
          <div className="overflow-y-auto no-scrollbar p-6">
            <AnimatePresence mode="wait">
              {!success ? (
                /* FORM VIEW */
                <motion.form
                  key="cake-form"
                  id="boutique-cake-form"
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

                  {/* Size and portions row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.cakeSizeLabel} *
                      </label>
                      <select
                        id="cake-size-select"
                        value={cakeSize}
                        onChange={(e) => setCakeSize(e.target.value)}
                        className="w-full p-3 bg-white border border-brand-olive-dark/10 rounded-xl text-xs text-brand-charcoal font-semibold focus:outline-none focus:border-brand-gold appearance-none"
                      >
                        {cakeSizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.cakePortions} *
                      </label>
                      <div className={`flex bg-white border rounded-xl overflow-hidden divide-x divide-brand-olive-dark/5 p-1 justify-between transition-colors ${
                        validationErrors.portions ? "border-red-500 bg-red-50/10" : "border-brand-olive-dark/10"
                      }`}>
                        <button
                          type="button"
                          onClick={() => handlePortionsChange(Math.max(4, portions - 2))}
                          className="px-2.5 py-1.5 text-xs font-bold text-brand-olive-medium hover:text-brand-olive-dark active:scale-95 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 py-1.5 text-xs font-bold text-brand-charcoal flex items-center">
                          {portions}
                        </span>
                        <button
                          type="button"
                          onClick={() => handlePortionsChange(Math.min(12, portions + 2))}
                          className="px-2.5 py-1.5 text-xs font-bold text-brand-olive-medium hover:text-brand-olive-dark active:scale-95 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {validationErrors.portions && (
                        <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                          {validationErrors.portions}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Flavour dropdown */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.cakeFlavour} *
                    </label>
                    <select
                      id="cake-flavour-select"
                      value={flavour}
                      onChange={(e) => setFlavour(e.target.value)}
                      className="w-full px-4 h-[44px] bg-white border border-brand-olive-dark/10 rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none focus:border-brand-gold appearance-none transition-colors"
                    >
                      {flavours.map((flav) => (
                        <option key={flav} value={flav}>
                          {flav}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Decoration Details */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.cakeDecoration} *
                    </label>
                    <textarea
                      id="cake-decorations-input"
                      rows={3}
                      required
                      placeholder="Specify colors, text inscriptions, preferred flowers, style..."
                      value={decoration}
                      onChange={(e) => handleDecorationChange(e.target.value)}
                      className={`w-full p-3 bg-white border rounded-xl text-xs text-brand-charcoal font-medium focus:outline-none transition-colors resize-none ${
                        validationErrors.decoration ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                      }`}
                    />
                    {validationErrors.decoration && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                        {validationErrors.decoration}
                      </p>
                    )}
                  </div>

                  {/* Image Reference Upload (Optional) */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.cakeImageLabel}
                    </label>

                    {referenceImage ? (
                      /* Preview thumbnail */
                      <div className="flex items-center gap-3 p-3.5 bg-white border border-brand-olive-dark/10 rounded-xl">
                        <img
                          src={referenceImage}
                          alt="Reference design"
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover rounded-lg border border-brand-stone-medium shadow-sm"
                        />
                        <div className="flex-grow min-w-0">
                          <p className="font-sans text-xs font-semibold text-brand-charcoal truncate">
                            reference_image.png
                          </p>
                          <p className="font-mono text-[9px] text-green-600 font-bold uppercase mt-0.5">
                            Attached successfully
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={removeSelectedImage}
                          className="p-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      /* Click to select button */
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-brand-stone-medium hover:border-brand-gold bg-white p-5 rounded-xl cursor-pointer flex flex-col items-center justify-center text-center transition-colors select-none group"
                      >
                        <FileImage className="w-6 h-6 text-brand-olive-medium/50 group-hover:text-brand-gold group-hover:scale-105 transition-all mb-2" />
                        <span className="font-sans text-xs font-bold text-brand-olive-medium group-hover:text-brand-gold">
                          {translations.cakeImageSelect}
                        </span>
                        <span className="font-sans text-[10px] text-brand-olive-medium/50 mt-1">
                          PNG, JPG, JPEG (Max 2MB)
                        </span>
                      </div>
                    )}

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

                  {/* Event Date */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.cakeDate} *
                    </label>
                    <input
                      id="cake-date-input"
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

                  {/* Customer Info row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.reserveName} *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                        <input
                          id="cake-name-input"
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
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.reservePhone} *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                        <input
                          id="cake-phone-input"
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
                  </div>

                  {/* Additional details */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                      {translations.cakeNotes}
                    </label>
                    <textarea
                      id="cake-notes-input"
                      rows={2}
                      placeholder="e.g., Deliver to table, allergy to hazelnuts..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3 bg-white border border-brand-olive-dark/10 rounded-xl text-xs text-brand-charcoal font-medium focus:outline-none focus:border-brand-gold resize-none"
                    />
                  </div>

                  {/* Submit Trigger */}
                  <button
                    id="submit-cake-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-4 bg-brand-olive-dark hover:bg-brand-olive-medium text-brand-stone-light text-xs md:text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all select-none mt-4 flex items-center justify-center gap-1.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed border border-brand-gold/15 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-brand-gold border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                    )}
                    <span>{isSubmitting ? "Sending..." : translations.cakeSubmit}</span>
                  </button>
                </motion.form>
              ) : (
                /* SUCCESS VIEW */
                <motion.div
                  key="cake-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center py-6 space-y-5"
                >
                  <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600 animate-bounce" />
                  </div>

                  <h4 className="font-serif font-bold text-xl text-brand-olive-dark leading-snug">
                    {translations.cakeSuccessTitle}
                  </h4>

                  <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed max-w-xs font-medium">
                    {translations.cakeSuccessDesc}
                  </p>

                  {/* Receipt Preview Card */}
                  <div className="w-full p-4 rounded-2xl bg-white border border-brand-olive-dark/5 text-left space-y-2.5 shadow-sm font-sans text-xs font-medium">
                    <div className="flex justify-between pb-2 border-b border-brand-stone-medium font-bold text-brand-olive-dark">
                      <span>Request ID</span>
                      <span className="font-mono text-[10px] text-brand-gold uppercase">{submittedId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Selected Flavour</span>
                      <span className="text-brand-charcoal font-bold">{flavour.split(" (")[0]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Size / Portions</span>
                      <span className="text-brand-charcoal font-bold">{cakeSize} / {portions} servings</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Event Date</span>
                      <span className="text-brand-charcoal font-bold">{date}</span>
                    </div>
                  </div>

                  <button
                    id="cake-success-close-btn"
                    onClick={() => setIsCakeOpen(false)}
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
