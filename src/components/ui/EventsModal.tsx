import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, CheckCircle2, User, Phone, Mail, Calendar, Sparkle } from "lucide-react";

export const EventsModal: React.FC = () => {
  const { isEventsOpen, setIsEventsOpen, translations, showToast } = useApp();

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(20);
  const [eventType, setEventType] = useState("Corporate Event");
  const [requirements, setRequirements] = useState("");

  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [submittedId, setSubmittedId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Disable body scroll when open and handle ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsEventsOpen(false);
      }
    };

    if (isEventsOpen) {
      window.addEventListener("keydown", handleKeyDown);
      // Auto-set default date to 1 month from now
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + 30);
      setDate(targetDate.toISOString().split("T")[0]);
    } else {
      if (success) {
        setName("");
        setPhone("");
        setEmail("");
        setRequirements("");
        setGuests(20);
        setSuccess(false);
        setSubmittedId("");
      }
      setError("");
      setValidationErrors({});
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isEventsOpen, success]);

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

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (validationErrors.email) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.email;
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

  const handleRequirementsChange = (val: string) => {
    setRequirements(val);
    if (validationErrors.requirements) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy.requirements;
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
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!date) {
      newErrors.date = "Date is required";
    }
    if (!requirements.trim()) {
      newErrors.requirements = "Event requirements details are required";
    }

    if (Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      setError(translations.reserveValidationErr || "Please fill out all required fields correctly.");
      return;
    }

    setValidationErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/private-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          eventDate: date,
          guests,
          eventType,
          requirements,
        }),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(resData.error || "Failed to submit private event request.");
      }

      setSubmittedId(resData.id || "EV-001");
      setSuccess(true);
      showToast("Private event inquiry sent successfully!", "success");
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      showToast(err.message || "Event request failed.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isEventsOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsEventsOpen(false)}
            className="absolute inset-0 bg-brand-olive-dark/45 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            id="private-event-modal"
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
            id="close-events-modal"
            onClick={() => setIsEventsOpen(false)}
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-white/90 text-brand-olive-dark shadow hover:bg-white transition-colors border border-brand-olive-dark/5"
            aria-label={translations.closeBtn}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Header */}
          <div className="px-6 pt-8 pb-4 border-b border-brand-stone-medium flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-brand-olive-light flex items-center justify-center mb-2.5">
              <Sparkle className="w-5 h-5 text-brand-olive-dark" />
            </div>
            <h3 className="font-serif font-bold text-xl text-brand-olive-dark">
              {translations.eventsTitle}
            </h3>
            <p className="font-sans text-[11px] text-brand-olive-medium font-medium uppercase tracking-wider mt-1">
              Bespoke Banqueting & Beachfront Celebrations
            </p>
          </div>

          {/* Scrollable Workspace */}
          <div className="overflow-y-auto no-scrollbar p-6">
            <AnimatePresence mode="wait">
              {!success ? (
                /* FORM VIEW */
                <motion.form
                  key="events-form"
                  id="celebration-event-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {/* Informational description box explaining pricing policy */}
                  <div className="p-4 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl text-[11px] text-brand-olive-dark font-medium leading-relaxed shadow-sm flex items-start gap-2.5">
                    <span className="text-sm select-none">✨</span>
                    <p className="flex-1">{translations.eventsDescription}</p>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl text-center">
                      {error}
                    </div>
                  )}

                  {/* Form fields in a unified responsive grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Event Type Choice */}
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.eventsType} *
                      </label>
                      <select
                        id="event-type-select"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full p-3 bg-white border border-brand-olive-dark/10 rounded-xl text-xs md:text-sm text-brand-charcoal font-semibold focus:outline-none focus:border-brand-gold appearance-none h-[44px]"
                      >
                        <option value="Wedding / Engagement">{translations.eventsTypeOptionWedding}</option>
                        <option value="Birthday / Anniversary">{translations.eventsTypeOptionBirthday}</option>
                        <option value="Corporate Event / Team Building">{translations.eventsTypeOptionCorporate}</option>
                        <option value="Private Party / Other">{translations.eventsTypeOptionPrivateParty}</option>
                      </select>
                    </div>

                    {/* Date Selector */}
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.eventsDate} *
                      </label>
                      <input
                        id="events-date-input"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => handleDateChange(e.target.value)}
                        className={`w-full p-3 bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors h-[44px] ${
                          validationErrors.date ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                        }`}
                      />
                      {validationErrors.date && (
                        <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                          {validationErrors.date}
                        </p>
                      )}
                    </div>

                    {/* Customer Name */}
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.reserveName} *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                        <input
                          id="events-name-input"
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

                    {/* Guests Selector */}
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.eventsGuests} *
                      </label>
                      <input
                        id="events-guests-input"
                        type="number"
                        required
                        min={10}
                        max={500}
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value, 10) || 20)}
                        className="w-full p-3 bg-white border border-brand-olive-dark/10 rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none focus:border-brand-gold h-[44px]"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.reservePhone} *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                        <input
                          id="events-phone-input"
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

                    {/* Email */}
                    <div>
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-olive-medium/60" />
                        <input
                          id="events-email-input"
                          type="email"
                          required
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => handleEmailChange(e.target.value)}
                          className={`w-full pl-10 pr-4 h-[44px] bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors ${
                            validationErrors.email ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                          }`}
                        />
                      </div>
                      {validationErrors.email && (
                        <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                          {validationErrors.email}
                        </p>
                      )}
                    </div>

                    {/* Requirements & Catering Needs (Full width on both) */}
                    <div className="sm:col-span-2">
                      <label className="text-[10px] md:text-xs uppercase tracking-wider font-bold text-brand-olive-medium block mb-1.5">
                        {translations.eventsRequirements} *
                      </label>
                      <textarea
                        id="events-requirements-input"
                        rows={3}
                        required
                        placeholder="Describe preferred catering items, decoration requirements, audio/visual setup details..."
                        value={requirements}
                        onChange={(e) => handleRequirementsChange(e.target.value)}
                        className={`w-full p-3 bg-white border rounded-xl text-xs md:text-sm text-brand-charcoal font-medium focus:outline-none transition-colors resize-none ${
                          validationErrors.requirements ? "border-red-500 bg-red-50/10 focus:border-red-500" : "border-brand-olive-dark/10 focus:border-brand-gold"
                        }`}
                      />
                      {validationErrors.requirements && (
                        <p className="text-[10px] text-red-500 font-bold mt-1 text-left">
                          {validationErrors.requirements}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Submit Trigger */}
                  <button
                    id="submit-events-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-4 bg-brand-olive-dark hover:bg-brand-olive-medium text-brand-stone-light text-xs md:text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all select-none mt-4 flex items-center justify-center gap-1.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed border border-brand-gold/15 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-brand-gold border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                    )}
                    <span>{isSubmitting ? "Sending..." : translations.eventsSubmit}</span>
                  </button>
                </motion.form>
              ) : (
                /* SUCCESS VIEW */
                <motion.div
                  key="events-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center py-6 space-y-5"
                >
                  <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600 animate-bounce" />
                  </div>

                  <h4 className="font-serif font-bold text-xl text-brand-olive-dark leading-snug">
                    {translations.eventsSuccessTitle}
                  </h4>

                  <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed max-w-xs font-medium">
                    {translations.eventsSuccessDesc}
                  </p>

                  {/* Receipt Preview Card */}
                  <div className="w-full p-4 rounded-2xl bg-white border border-brand-olive-dark/5 text-left space-y-2.5 shadow-sm font-sans text-xs font-medium">
                    <div className="flex justify-between pb-2 border-b border-brand-stone-medium font-bold text-brand-olive-dark">
                      <span>Inquiry Reference</span>
                      <span className="font-mono text-[10px] text-brand-gold uppercase">{submittedId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Event Type</span>
                      <span className="text-brand-charcoal font-bold">{eventType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Guests Count</span>
                      <span className="text-brand-charcoal font-bold">{guests} persons</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-olive-medium">Scheduled Date</span>
                      <span className="text-brand-charcoal font-bold">{date}</span>
                    </div>
                  </div>

                  <button
                    id="events-success-close-btn"
                    onClick={() => setIsEventsOpen(false)}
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
