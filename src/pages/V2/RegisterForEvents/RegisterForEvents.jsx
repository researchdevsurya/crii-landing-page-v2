import React, { useState, useEffect, useRef, useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "../../../components/SEO";
import {
  School,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Search,
  AlertCircle,
  Loader2,
  ShieldCheck,
  CalendarCheck,
  Clock,
  Building2,
  RefreshCw,
  Award,
  BookOpen,
  FileCheck2,
  X,
} from "lucide-react";
import { RegistrationBannerSections } from "./RegistrationBannerSections";
import { CONSENT_SECTIONS } from "./consentData";

/* ═══════════════════════════════════════════════════════════════
   SEARCHABLE DROPDOWN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
function SearchableDropdown({
  label,
  placeholder,
  options = [],
  value,
  onChange,
  loading = false,
  error,
  required = false,
  disabled = false,
  icon: Icon,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const selectedOpt = options.find((opt) => String(opt.id) === String(value));
    setSearchTerm(selectedOpt && selectedOpt.name ? selectedOpt.name : "");
  }, [value, options]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        const selectedOpt = options.find(
          (opt) => String(opt.id) === String(value),
        );
        setSearchTerm(selectedOpt && selectedOpt.name ? selectedOpt.name : "");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value, options]);

  const filteredOptions = options.filter((opt) =>
    ((opt && opt.name) || "")
      .toLowerCase()
      .includes((searchTerm || "").toLowerCase()),
  );

  return (
    <div className="relative" ref={containerRef}>
      <label className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          {Icon && <Icon className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
          {label}
          {required && <span className="text-rose-500">*</span>}
        </span>
      </label>

      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder={
            disabled
              ? "Select prerequisite first"
              : loading
                ? "Loading options..."
                : placeholder
          }
          value={searchTerm}
          disabled={disabled || loading}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => {
            if (!disabled && !loading) setIsOpen(true);
          }}
          className={`w-full bg-slate-50/70 border rounded-xl pl-3.5 sm:pl-4 pr-10 py-3 text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
            disabled
              ? "bg-slate-100/70 text-slate-400 cursor-not-allowed border-slate-200"
              : error
                ? "border-rose-300 focus:border-rose-500"
                : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
          }`}
          autoComplete="off"
        />

        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-slate-400">
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          ) : (
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                isOpen ? "rotate-180 text-blue-600" : ""
              }`}
            />
          )}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && !disabled && !loading && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-1.5 bg-white border border-slate-200 rounded-xl max-h-60 overflow-hidden flex flex-col py-1"
          >
            <div className="px-3 py-1.5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2 text-[11px] sm:text-xs text-slate-500">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>
                Search {label.toLowerCase()} ({filteredOptions.length})
              </span>
            </div>

            <ul className="overflow-y-auto max-h-52 divide-y divide-slate-50 py-1">
              {filteredOptions.length === 0 ? (
                <li className="px-4 py-4 text-[11px] sm:text-xs text-slate-400 text-center">
                  No matches found for "{searchTerm}"
                </li>
              ) : (
                filteredOptions.map((opt) => {
                  const isSelected = String(opt.id) === String(value);
                  return (
                    <li
                      key={opt.id}
                      onClick={() => {
                        onChange(opt.id, opt.name);
                        setSearchTerm(opt.name);
                        setIsOpen(false);
                      }}
                      className={`px-4 py-3 sm:py-2.5 text-[13px] sm:text-sm cursor-pointer transition-colors flex items-center justify-between ${
                        isSelected
                          ? "bg-blue-50 text-blue-700 font-semibold"
                          : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                      }`}
                    >
                      <span>{opt.name}</span>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 ml-2" />
                      )}
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN EVENT REGISTRATION COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export const RegisterForEvents = () => {
  const [searchParams] = useSearchParams();
  const eventParam = searchParams.get("event") || "";
  const rawCityParam = (searchParams.get("city") || "").trim();
  const srcParam = searchParams.get("src") || "event_registration";
  const rawRefid = (
    searchParams.get("refid") ||
    searchParams.get("id") ||
    ""
  ).trim();

  const [boards, setBoards] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingBoards, setLoadingBoards] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const registrationCardRef = useRef(null);
  const [activeRefid, setActiveRefid] = useState(rawRefid);
  const [verifiedEventName, setVerifiedEventName] = useState("");
  const [verifiedEventCity, setVerifiedEventCity] = useState("");
  const [verifiedEventDate, setVerifiedEventDate] = useState("");
  const [verifiedEventTime, setVerifiedEventTime] = useState("");
  const [verifiedEventVenue, setVerifiedEventVenue] = useState("");
  const [requiresCitySelection, setRequiresCitySelection] = useState(false);
  const [availableEventLocations, setAvailableEventLocations] = useState([]);
  const [cityProvidedFromUrl, setCityProvidedFromUrl] = useState("");
  const [refidStatus, setRefidStatus] = useState(
    rawRefid ? "checking" : "missing",
  ); // "checking" | "valid" | "invalid" | "missing"
  const [invalidLinkPopup, setInvalidLinkPopup] = useState(!rawRefid);
  const [consentModalOpen, setConsentModalOpen] = useState(false);

  useEffect(() => {
    if (!consentModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setConsentModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [consentModalOpen]);
  const [invalidLinkMessage, setInvalidLinkMessage] = useState(
    !rawRefid
      ? "An official invite link (RefID) is required to access this form."
      : "",
  );

  // Verify compulsory refid & ?city= against outreach_form_filling_links (prompts Principal for Event City only when missing or invalid)
  useEffect(() => {
    if (!rawRefid) {
      setActiveRefid("");
      setVerifiedEventName("");
      setVerifiedEventCity("");
      setVerifiedEventDate("");
      setVerifiedEventTime("");
      setVerifiedEventVenue("");
      setRequiresCitySelection(false);
      setAvailableEventLocations([]);
      setCityProvidedFromUrl("");
      setRefidStatus("missing");
      setInvalidLinkMessage(
        "An official invite link (RefID) is required to access this form.",
      );
      setInvalidLinkPopup(true);
      return;
    }

    let cancelled = false;
    setRefidStatus("checking");
    const verifyRefid = async () => {
      try {
        const baseUrl =
          import.meta.env.VITE_API_URL ||
          "https://api-live.careerreadyindia.com/api/v1";
        const res = await fetch(
          `${baseUrl}/outreach/leads/event/verify?refid=${encodeURIComponent(rawRefid)}&city=${encodeURIComponent(rawCityParam)}&form_id=1`,
        );
        const data = await res.json();
        if (cancelled) return;
        if (data?.success && data?.valid === true) {
          setActiveRefid(data.refid || rawRefid);
          if (data.requires_city_selection) {
            setRequiresCitySelection(true);
            setAvailableEventLocations(
              Array.isArray(data.available_locations)
                ? data.available_locations
                : [],
            );
            setCityProvidedFromUrl(data.city_provided || "");
            setVerifiedEventName("");
            setVerifiedEventCity("");
            setVerifiedEventDate("");
            setVerifiedEventTime("");
            setVerifiedEventVenue("");
          } else {
            setRequiresCitySelection(false);
            setAvailableEventLocations([]);
            setCityProvidedFromUrl("");
            setVerifiedEventName(data.event_name || "");
            setVerifiedEventCity(data.city_name || rawCityParam || "");
            setVerifiedEventDate(data.event_date || "");
            setVerifiedEventTime(data.event_time || "");
            setVerifiedEventVenue(data.event_venue || "");
          }
          setRefidStatus("valid");
          setInvalidLinkPopup(false);
          setInvalidLinkMessage("");
        } else {
          setActiveRefid(rawRefid);
          setVerifiedEventName("");
          setVerifiedEventCity("");
          setVerifiedEventDate("");
          setVerifiedEventTime("");
          setVerifiedEventVenue("");
          setRequiresCitySelection(false);
          setAvailableEventLocations([]);
          setCityProvidedFromUrl("");
          setRefidStatus("invalid");
          setInvalidLinkMessage(
            data?.message || "Your link is not in existence.",
          );
          setInvalidLinkPopup(true);
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Error verifying refid:", err);
        setRefidStatus("invalid");
        setInvalidLinkMessage(
          "Unable to verify your invite link. Please check your link and try again.",
        );
        setInvalidLinkPopup(true);
      }
    };

    verifyRefid();
    return () => {
      cancelled = true;
    };
  }, [rawRefid, rawCityParam]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch Indian states on mount using standard API
  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoadingStates(true);
        const baseUrl =
          import.meta.env.VITE_API_URL ||
          "https://api-live.careerreadyindia.com/api/v1";
        const res = await fetch(`${baseUrl}/master/states`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setStates(data.data.map((s) => ({ id: s.id, name: s.name })));
        }
      } catch (err) {
        console.error("Error fetching states:", err);
      } finally {
        setLoadingStates(false);
      }
    };
    fetchStates();
  }, []);

  // Fetch Education Boards on mount
  useEffect(() => {
    const fetchBoards = async () => {
      try {
        setLoadingBoards(true);
        const baseUrl =
          import.meta.env.VITE_API_URL ||
          "https://api-live.careerreadyindia.com/api/v1";
        const res = await fetch(`${baseUrl}/master/public/education-boards`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setBoards(data.data.map((b) => ({ id: b.id, name: b.name })));
        } else {
          // Fallback list of common boards
          setBoards([
            { id: 1, name: "CBSE" },
            { id: 2, name: "ICSE / CISCE" },
            { id: 3, name: "State Board" },
            { id: 4, name: "IB (International Baccalaureate)" },
            { id: 5, name: "Cambridge (IGCSE / A-Levels)" },
            { id: 6, name: "Other" },
          ]);
        }
      } catch (err) {
        console.error("Error fetching boards:", err);
        setBoards([
          { id: 1, name: "CBSE" },
          { id: 2, name: "ICSE / CISCE" },
          { id: 3, name: "State Board" },
          { id: 4, name: "IB (International Baccalaureate)" },
          { id: 5, name: "Cambridge (IGCSE / A-Levels)" },
          { id: 6, name: "Other" },
        ]);
      } finally {
        setLoadingBoards(false);
      }
    };
    fetchBoards();
  }, []);

  // State selection handler -> triggers city fetching
  const handleStateChange = async (stateId, stateName) => {
    formik.setFieldValue("stateId", stateId);
    formik.setFieldValue("stateName", stateName);
    formik.setFieldValue("cityId", "");
    formik.setFieldValue("cityName", "");

    if (!stateId) {
      setCities([]);
      return;
    }

    try {
      setLoadingCities(true);
      const baseUrl =
        import.meta.env.VITE_API_URL ||
        "https://api-live.careerreadyindia.com/api/v1";
      const res = await fetch(`${baseUrl}/master/cities/${stateId}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setCities(data.data.map((c) => ({ id: c.id, name: c.name })));
      } else {
        setCities([]);
      }
    } catch (err) {
      console.error("Error fetching cities:", err);
      setCities([]);
    } finally {
      setLoadingCities(false);
    }
  };

  const handleCityChange = (cityId, cityName) => {
    formik.setFieldValue("cityId", cityId);
    formik.setFieldValue("cityName", cityName);
  };

  const eventCityOptions = useMemo(
    () =>
      availableEventLocations.map((loc) => ({
        id: loc.city_name,
        name: loc.venue ? `${loc.city_name} — ${loc.venue}` : loc.city_name,
      })),
    [availableEventLocations],
  );

  const handleEventCitySelect = (cityName) => {
    formik.setFieldValue("eventCity", cityName);
    const matched = availableEventLocations.find(
      (loc) =>
        String(loc.city_name || "").toLowerCase() ===
        String(cityName || "").toLowerCase(),
    );
    if (matched) {
      setVerifiedEventCity(matched.city_name || "");
      setVerifiedEventName(matched.event_name || "");
      setVerifiedEventDate(matched.date || "");
      setVerifiedEventTime(matched.time || "");
      setVerifiedEventVenue(matched.venue || "");
    } else {
      setVerifiedEventCity("");
      setVerifiedEventName("");
      setVerifiedEventDate("");
      setVerifiedEventTime("");
      setVerifiedEventVenue("");
    }
  };

  // Formik validation schema: 2 student fields (up to 10th, 11th & 12th) & consent
  const validationSchema = Yup.object({
    eventCity: requiresCitySelection
      ? Yup.string().required("Please select your Event City")
      : Yup.string(),
    schoolName: Yup.string()
      .trim()
      .min(3, "School name must be at least 3 characters")
      .required("School Name is required"),
    boardId: Yup.string().required("Please select your Education Board"),
    principalName: Yup.string()
      .trim()
      .min(2, "Principal name must be at least 2 characters")
      .required("Principal Name is required"),
    principalEmail: Yup.string()
      .trim()
      .email("Please enter a valid official email address")
      .required("Principal Email is required"),
    whatsappNumber: Yup.string()
      .trim()
      .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")
      .required("WhatsApp Number is required"),
    stateId: Yup.string().required("Please select your State"),
    cityId: Yup.string().required("Please select your City"),
    address: Yup.string()
      .trim()
      .min(5, "Address must be at least 5 characters")
      .required("School Address is required"),
    totalStudentsUpTo10: Yup.number()
      .typeError("Please enter a valid number")
      .integer("Must be a whole number")
      .min(0, "Cannot be negative")
      .required("Student count up to 10th is required"),
    totalStudents11And12: Yup.number()
      .typeError("Please enter a valid number")
      .integer("Must be a whole number")
      .min(0, "Cannot be negative")
      .required("Class 11th & 12th student count is required"),
    consent: Yup.boolean().oneOf(
      [true],
      "Please accept the CRII Event Consent to submit",
    ),
  });

  const formik = useFormik({
    initialValues: {
      eventCity: "",
      schoolName: "",
      boardId: "",
      boardName: "",
      principalName: "",
      principalEmail: "",
      whatsappNumber: "",
      stateId: "",
      stateName: "",
      cityId: "",
      cityName: "",
      address: "",
      totalStudentsUpTo10: "",
      totalStudents11And12: "",
      consent: false,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, setFieldError }) => {
      setSubmitError("");
      if (!activeRefid || refidStatus !== "valid") {
        const msg =
          invalidLinkMessage ||
          "A valid invite link (RefID) is required to submit this registration.";
        setInvalidLinkMessage(msg);
        setInvalidLinkPopup(true);
        setSubmitError(msg);
        setSubmitting(false);
        return;
      }

      try {
        const baseUrl =
          import.meta.env.VITE_API_URL ||
          "https://api-live.careerreadyindia.com/api/v1";

        const payload = {
          form_id: 1,
          refid: activeRefid,
          eventCity:
            values.eventCity || verifiedEventCity || rawCityParam || null,
          urlCity: rawCityParam || null,
          schoolName: values.schoolName,
          boardId: values.boardId,
          boardName: values.boardName,
          stateId: values.stateId,
          stateName: values.stateName,
          cityId: values.cityId,
          cityName: values.cityName,
          address: values.address,
          principalName: values.principalName,
          principalEmail: values.principalEmail,
          whatsappNumber: values.whatsappNumber,
          totalStudentsUpTo10: Number(values.totalStudentsUpTo10),
          totalStudents11And12: Number(values.totalStudents11And12),
          consentAccepted: Boolean(values.consent),
          eventName: eventParam || verifiedEventName || null,
          src: srcParam,
        };

        const res = await fetch(`${baseUrl}/outreach/leads/event`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok && data.success) {
          setSubmittedData(values);
          setSubmitted(true);
          requestAnimationFrame(() => {
            registrationCardRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
          });
        } else {
          const errMsg =
            data.message ||
            "Failed to submit event registration. Please try again.";
          if (data.field) {
            setFieldError(data.field, errMsg);
          }
          if (data.invalidRefid) {
            setRefidStatus("invalid");
            setInvalidLinkMessage(errMsg);
            setInvalidLinkPopup(true);
          }
          setSubmitError(errMsg);
        }
      } catch (err) {
        console.error("Submission error:", err);
        setSubmitError(
          "An unexpected error occurred. Please check your internet connection.",
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Calculate combined student cohort dynamically across 2 fields (up to 10th, 11th & 12th)
  const totalCombinedStudents =
    (Number(formik.values.totalStudentsUpTo10) || 0) +
    (Number(formik.values.totalStudents11And12) || 0);

  const displayCityTitle =
    verifiedEventCity ||
    (requiresCitySelection ? "India" : rawCityParam || "India");

  const displayEventTitle =
    eventParam || verifiedEventName || "Career Ready India Conclave";

  const activeLocationMeta = verifiedEventCity
    ? {
        city: verifiedEventCity,
        date: verifiedEventDate || "",
        time: verifiedEventTime || "",
        venue: verifiedEventVenue || "",
      }
    : null;

  return (
    <>
      <SEO
        title={`Register Your School in ${displayEventTitle} — ${displayCityTitle} | CRII`}
        description="Register your institution for the official CRII School Career & Guidance Event. Empower your Class 8 to Class 12 students with national psychometric assessments, stream selection, and career pathways."
      />
      <RegistrationBannerSections />
      <div className="min-h-screen bg-white pt-20 sm:pt-24 pb-12 sm:pb-20 px-3 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Upper Initiative Overview: Career Ready India x Times Network */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-8 sm:mb-10 rounded-3xl  border-slate-200/80 bg-gradient-to-b  px-5 py-7 sm:px-10 sm:py-10"
          >
            <div className="flex flex-col items-center text-center space-y-4 sm:space-y-5">
              <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-800 tracking-tight leading-[1.15] max-w-3xl">
                What is <span className="">Career Ready India</span>?
              </h2>

              <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-3xl">
                <strong className="font-semibold text-slate-800">
                  Career Ready India Initiative (CRII)
                </strong>{" "}
                is a national Higher Education &amp; School Partnership
                programme—now in strategic partnership with{" "}
                <strong className="font-semibold text-slate-800">
                  Times Network
                </strong>
                —on a mission to make{" "}
                <strong className="font-semibold text-slate-800">
                  10,000+ schools
                </strong>{" "}
                across India career and college ready. Everything a Grade 8–12
                student and institution needs is delivered at{" "}
                <strong className="font-semibold ">zero cost</strong> to
                participating schools.
              </p>
            </div>
          </motion.section>

          <div className="max-w-4xl mx-auto">
            {/* Compact Registration Header section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-center mb-5 sm:mb-7 px-2 space-y-2.5"
            >
              <h1 className="text-lg sm:text-2xl font-bold text-slate-800 tracking-tight leading-snug">
                Register Your School in{" "}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={displayEventTitle}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="text-slate-800 inline"
                  >
                    {displayEventTitle}
                  </motion.span>
                </AnimatePresence>{" "}
                <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="text-slate-800">—</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={displayCityTitle}
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="text-slate-800 inline-block"
                    >
                      {displayCityTitle}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <AnimatePresence>
                {activeLocationMeta &&
                  (activeLocationMeta.date ||
                    activeLocationMeta.time ||
                    activeLocationMeta.venue) && (
                    <motion.div
                      key={`${activeLocationMeta.city}-${activeLocationMeta.date}`}
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex flex-wrap items-center justify-center gap-2.5 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {activeLocationMeta.date && (
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarCheck className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                          <span>{activeLocationMeta.date}</span>
                        </span>
                      )}
                      {activeLocationMeta.date && activeLocationMeta.time && (
                        <span className="text-slate-400">•</span>
                      )}
                      {activeLocationMeta.time && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                          <span>{activeLocationMeta.time}</span>
                        </span>
                      )}
                      {(activeLocationMeta.date || activeLocationMeta.time) &&
                        activeLocationMeta.venue && (
                          <span className="text-slate-400">•</span>
                        )}
                      {activeLocationMeta.venue && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                          <span>{activeLocationMeta.venue}</span>
                        </span>
                      )}
                    </motion.div>
                  )}
              </AnimatePresence>
            </motion.div>

            {/* Invalid / Missing RefID Alert Popup */}
            {invalidLinkPopup && (
              <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-4">
                <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-sm p-5 sm:p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-slate-800">
                      {refidStatus === "missing"
                        ? "Invite Link Required"
                        : "Link Not Found"}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {invalidLinkMessage || "Your link is not in existence."}
                    </p>
                  </div>
                  <Link
                    to="/"
                    className="block w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                  >
                    Back to Homepage
                  </Link>
                </div>
              </div>
            )}

            {/* Form Card or Success Screen */}
            <div
              ref={registrationCardRef}
              className="bg-white rounded-2xl sm:rounded-3xl md:border border-slate-200/80 overflow-hidden scroll-mt-24"
            >
              {submitted ? (
                /* ── SUCCESS STATE ── */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-5 sm:p-12 text-center"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6">
                    <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>

                  <span className="inline-block px-3 py-1 bg-emerald-100/70 text-emerald-800 text-[11px] sm:text-xs font-bold rounded-full mb-3">
                    Registration Successful
                  </span>

                  <h2 className="text-lg sm:text-3xl font-extrabold text-slate-800">
                    Thank You, {submittedData?.principalName || "Principal"}!
                  </h2>

                  <p className="mt-3 text-slate-600 max-w-lg mx-auto text-xs sm:text-base">
                    <strong className="text-slate-800">
                      {submittedData?.schoolName}
                    </strong>{" "}
                    has been successfully registered for the CRII Career
                    Guidance Event.
                  </p>

                  {/* Summary Card */}
                  <div className="mt-6 sm:mt-8 max-w-lg mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-left text-xs sm:text-sm space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                      <span className="text-slate-500 font-medium text-[11px] sm:text-sm">
                        Education Board:
                      </span>
                      <span className="text-slate-800 font-semibold">
                        {submittedData?.boardName || "Affiliated Board"}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                      <span className="text-slate-500 font-medium text-[11px] sm:text-sm">
                        Location:
                      </span>
                      <span className="text-slate-800 font-semibold">
                        {submittedData?.cityName}, {submittedData?.stateName}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                      <span className="text-slate-500 font-medium text-[11px] sm:text-sm">
                        WhatsApp Updates:
                      </span>
                      <span className="text-slate-800 font-semibold">
                        +91 {submittedData?.whatsappNumber}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                      <span className="text-slate-500 font-medium text-[11px] sm:text-sm">
                        Official Email:
                      </span>
                      <span className="text-slate-800 font-semibold break-all">
                        {submittedData?.principalEmail}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 pt-1">
                      <span className="text-slate-500 font-medium text-[11px] sm:text-sm">
                        Student Strength:
                      </span>
                      <div className="sm:text-right">
                        <span className="text-blue-700 font-bold">
                          {(Number(submittedData?.totalStudentsUpTo10) || 0) +
                            (Number(submittedData?.totalStudents11And12) ||
                              0)}{" "}
                          Students
                        </span>
                        <p className="text-[11px] sm:text-xs text-slate-500 font-normal mt-0.5">
                          Up to 10th: {submittedData?.totalStudentsUpTo10} |
                          11th &amp; 12th: {submittedData?.totalStudents11And12}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-8 p-4 max-w-lg mx-auto bg-blue-50/80 border border-blue-100 rounded-xl text-left flex items-start gap-3 text-[11px] sm:text-xs text-blue-900">
                    <CalendarCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Next Step:</p>
                      <p className="mt-0.5 text-blue-800">
                        Our institutional event coordinator will connect with
                        you via WhatsApp and Email within 24 hours to confirm
                        date slots, deliver student orientation materials, and
                        activate your school portal.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        formik.resetForm();
                        if (requiresCitySelection) {
                          setVerifiedEventCity("");
                          setVerifiedEventName("");
                          setVerifiedEventDate("");
                          setVerifiedEventTime("");
                          setVerifiedEventVenue("");
                        }
                        setSubmitted(false);
                        setSubmittedData(null);
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs sm:text-sm hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 outline-none focus:outline-none focus-visible:outline-none cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Register Another Institution
                    </button>
                    <Link
                      to="/"
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-xs sm:text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 outline-none focus:outline-none focus-visible:outline-none"
                    >
                      <span>Back to Homepage</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                /* ── FORM STATE ── */
                <form
                  onSubmit={formik.handleSubmit}
                  className="p-4 sm:p-8 lg:p-12 space-y-6 sm:space-y-8"
                >
                  {/* ── SECTION 1: School Identity & Location ── */}
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-slate-700">
                          School Identity &amp; Location
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-500">
                          Provide official institutional details &amp;
                          affiliated board
                        </p>
                      </div>
                    </div>

                    {/* Event City Fallback Selector (only shown if URL/invite has no valid city) */}
                    {requiresCitySelection && (
                      <div className="space-y-2.5">
                        {cityProvidedFromUrl && (
                          <p className="text-[11px] sm:text-xs text-amber-800 font-medium flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                            <span>
                              Event location for &ldquo;{cityProvidedFromUrl}
                              &rdquo; was not found. Please select your Event
                              City below.
                            </span>
                          </p>
                        )}
                        <SearchableDropdown
                          label="Select Event City"
                          placeholder="Choose an active Conclave city"
                          options={eventCityOptions}
                          value={formik.values.eventCity}
                          onChange={(selectedCity) =>
                            handleEventCitySelect(selectedCity)
                          }
                          loading={false}
                          error={
                            formik.touched.eventCity && formik.errors.eventCity
                          }
                          required={true}
                          icon={CalendarCheck}
                        />
                      </div>
                    )}

                    {/* School Name & Board Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* School Name */}
                      <div>
                        <label
                          htmlFor="schoolName"
                          className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5"
                        >
                          <School className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          School Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="schoolName"
                            name="schoolName"
                            type="text"
                            placeholder="e.g., Delhi Public School / St. Xavier's"
                            value={formik.values.schoolName}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={`w-full bg-slate-50/70 border rounded-xl px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
                              formik.touched.schoolName &&
                              formik.errors.schoolName
                                ? "border-rose-300 focus:border-rose-500"
                                : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
                            }`}
                          />
                        </div>
                        {formik.touched.schoolName &&
                          formik.errors.schoolName && (
                            <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              {formik.errors.schoolName}
                            </p>
                          )}
                      </div>

                      {/* Education Board Dropdown */}
                      <SearchableDropdown
                        label="Education Board"
                        placeholder="Select Board (CBSE, ICSE, State...)"
                        options={boards}
                        value={formik.values.boardId}
                        onChange={(boardId, boardName) => {
                          formik.setFieldValue("boardId", boardId);
                          formik.setFieldValue("boardName", boardName);
                        }}
                        loading={loadingBoards}
                        error={formik.touched.boardId && formik.errors.boardId}
                        required={true}
                        icon={Award}
                      />
                    </div>

                    {/* State & City Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* State Dropdown */}
                      <SearchableDropdown
                        label="Select State"
                        placeholder="Type or select state"
                        options={states}
                        value={formik.values.stateId}
                        onChange={handleStateChange}
                        loading={loadingStates}
                        error={formik.touched.stateId && formik.errors.stateId}
                        required={true}
                        icon={Building2}
                      />

                      {/* City Dropdown */}
                      <SearchableDropdown
                        label="Select City"
                        placeholder={
                          formik.values.stateId
                            ? "Type or select city"
                            : "Select a State first"
                        }
                        options={cities}
                        value={formik.values.cityId}
                        onChange={handleCityChange}
                        loading={loadingCities}
                        disabled={!formik.values.stateId}
                        error={formik.touched.cityId && formik.errors.cityId}
                        required={true}
                        icon={MapPin}
                      />
                    </div>

                    {/* Address */}
                    <div>
                      <label
                        htmlFor="address"
                        className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5"
                      >
                        <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        School Campus Address{" "}
                        <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        rows={2}
                        placeholder="Complete school address, campus street, landmark, and pincode"
                        value={formik.values.address}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className={`w-full bg-slate-50/70 border rounded-xl px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 resize-y ${
                          formik.touched.address && formik.errors.address
                            ? "border-rose-300 focus:border-rose-500"
                            : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
                        }`}
                      />
                      {formik.touched.address && formik.errors.address && (
                        <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {formik.errors.address}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* ── SECTION 2: Principal / Leadership Contact ── */}
                  <div className="space-y-4 sm:space-y-5 pt-1 sm:pt-2">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-slate-700">
                          Principal &amp; Authority Details
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-500">
                          Contact person for scheduling &amp; event clearance
                        </p>
                      </div>
                    </div>

                    {/* Principal Name */}
                    <div>
                      <label
                        htmlFor="principalName"
                        className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5"
                      >
                        <User className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        Principal Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="principalName"
                        name="principalName"
                        type="text"
                        placeholder="e.g., Dr. Rajesh Sharma / Sister Mary Joseph"
                        value={formik.values.principalName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className={`w-full bg-slate-50/70 border rounded-xl px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
                          formik.touched.principalName &&
                          formik.errors.principalName
                            ? "border-rose-300 focus:border-rose-500"
                            : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
                        }`}
                      />
                      {formik.touched.principalName &&
                        formik.errors.principalName && (
                          <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {formik.errors.principalName}
                          </p>
                        )}
                    </div>

                    {/* Principal Email & WhatsApp Number Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Principal Email */}
                      <div>
                        <label
                          htmlFor="principalEmail"
                          className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          Principal Email{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="principalEmail"
                          name="principalEmail"
                          type="email"
                          inputMode="email"
                          placeholder="principal@school.edu.in"
                          value={formik.values.principalEmail}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          className={`w-full bg-slate-50/70 border rounded-xl px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
                            formik.touched.principalEmail &&
                            formik.errors.principalEmail
                              ? "border-rose-300 focus:border-rose-500"
                              : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
                          }`}
                        />
                        {formik.touched.principalEmail &&
                          formik.errors.principalEmail && (
                            <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              {formik.errors.principalEmail}
                            </p>
                          )}
                      </div>

                      {/* WhatsApp Number */}
                      <div>
                        <label
                          htmlFor="whatsappNumber"
                          className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          WhatsApp Number{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3.5 text-[13px] sm:text-sm font-semibold text-slate-500 border-r border-slate-200 pr-2.5">
                            +91
                          </span>
                          <input
                            id="whatsappNumber"
                            name="whatsappNumber"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="9876543210"
                            value={formik.values.whatsappNumber}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, "");
                              formik.setFieldValue("whatsappNumber", val);
                            }}
                            onBlur={formik.handleBlur}
                            className={`w-full bg-slate-50/70 border rounded-xl pl-16 pr-4 py-3 text-[13px] sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
                              formik.touched.whatsappNumber &&
                              formik.errors.whatsappNumber
                                ? "border-rose-300 focus:border-rose-500"
                                : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
                            }`}
                          />
                        </div>
                        {formik.touched.whatsappNumber &&
                        formik.errors.whatsappNumber ? (
                          <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {formik.errors.whatsappNumber}
                          </p>
                        ) : (
                          <p className="text-[11px] text-slate-400 mt-1 ml-1">
                            Event coordination schedule and passes will be
                            shared on this number.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ── SECTION 3: Student Cohort (2 Fields: Up to 10th, 11th & 12th) ── */}
                  <div className="space-y-4 sm:space-y-6 pt-1 sm:pt-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-slate-100 gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-slate-700">
                          Student Strength
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-500">
                          Enter student count up to 10th and in 11th &amp; 12th
                        </p>
                      </div>

                      {/* Live Total Pill (tablet/desktop) */}
                      {totalCombinedStudents > 0 && (
                        <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-200/80 rounded-full text-xs font-bold">
                          <Users className="w-3.5 h-3.5 text-blue-600" />
                          <span>
                            Total Students: {totalCombinedStudents} Students
                          </span>
                        </div>
                      )}
                    </div>

                    {/* 2 Fields Responsive Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      {/* Field 1: Students Up to 10th */}
                      <div className="bg-slate-50/50 p-3.5 sm:p-4 rounded-2xl border border-slate-200/70 hover:border-blue-200 transition-colors">
                        <label
                          htmlFor="totalStudentsUpTo10"
                          className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5"
                        >
                          <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                          Count of Students Up to 10th{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="totalStudentsUpTo10"
                          name="totalStudentsUpTo10"
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="e.g., 350"
                          value={formik.values.totalStudentsUpTo10}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          className={`w-full bg-white border rounded-xl px-3.5 sm:px-4 py-2.5 text-[13px] sm:text-sm font-semibold text-slate-800 placeholder:text-slate-400 placeholder:font-normal outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
                            formik.touched.totalStudentsUpTo10 &&
                            formik.errors.totalStudentsUpTo10
                              ? "border-rose-300 focus:border-rose-500"
                              : "border-slate-200 focus:border-blue-500"
                          }`}
                        />
                        {formik.touched.totalStudentsUpTo10 &&
                          formik.errors.totalStudentsUpTo10 && (
                            <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              {formik.errors.totalStudentsUpTo10}
                            </p>
                          )}
                      </div>

                      {/* Field 2: Students in 11th & 12th */}
                      <div className="bg-slate-50/50 p-3.5 sm:p-4 rounded-2xl border border-slate-200/70 hover:border-blue-200 transition-colors">
                        <label
                          htmlFor="totalStudents11And12"
                          className="text-[11px] sm:text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5"
                        >
                          <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                          Count of Students in 11th &amp; 12th{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="totalStudents11And12"
                          name="totalStudents11And12"
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="e.g., 280"
                          value={formik.values.totalStudents11And12}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          className={`w-full bg-white border rounded-xl px-3.5 sm:px-4 py-2.5 text-[13px] sm:text-sm font-semibold text-slate-800 placeholder:text-slate-400 placeholder:font-normal outline-none focus:outline-none focus-visible:outline-none transition-colors duration-200 ${
                            formik.touched.totalStudents11And12 &&
                            formik.errors.totalStudents11And12
                              ? "border-rose-300 focus:border-rose-500"
                              : "border-slate-200 focus:border-blue-500"
                          }`}
                        />
                        {formik.touched.totalStudents11And12 &&
                          formik.errors.totalStudents11And12 && (
                            <p className="text-rose-500 text-[11px] sm:text-xs mt-1.5 ml-1 flex items-center gap-1 font-medium">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              {formik.errors.totalStudents11And12}
                            </p>
                          )}
                      </div>
                    </div>

                    {/* Mobile Total Pill */}
                    {totalCombinedStudents > 0 && (
                      <div className="sm:hidden flex items-center justify-between p-3 bg-blue-50 text-blue-800 border border-blue-200 rounded-xl text-[11px] font-semibold">
                        <span>Total Student Strength:</span>
                        <span className="text-xs font-bold text-blue-600">
                          {totalCombinedStudents} Students
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ── CONSENT CHECKBOX & SUBMISSION BUTTON ── */}
                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div className="py-1">
                      <label
                        htmlFor="consent"
                        className="inline-flex items-start gap-2.5 cursor-pointer select-none group"
                      >
                        <span className="relative flex items-center justify-center p-1.5 -m-1.5 rounded-full group-hover:bg-blue-50/80 transition-colors shrink-0 mt-0.5">
                          <input
                            id="consent"
                            name="consent"
                            type="checkbox"
                            checked={formik.values.consent}
                            onChange={formik.handleChange}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`w-[18px] h-[18px] rounded-[3px] border-2 flex items-center justify-center transition-colors duration-150 ${
                              formik.values.consent
                                ? "bg-[#1a73e8] border-[#1a73e8]"
                                : "bg-white border-slate-500 group-hover:border-slate-700"
                            }`}
                          >
                            {formik.values.consent && (
                              <svg
                                viewBox="0 0 14 14"
                                fill="none"
                                className="w-3 h-3 text-white"
                              >
                                <path
                                  d="M2.5 7.2L5.5 10.2L11.5 3.8"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                        </span>
                        <span className="text-[11px] sm:text-sm text-slate-700 leading-relaxed pt-0.5">
                          I confirm that I am authorized to submit this school
                          event registration and agree to the{" "}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setConsentModalOpen(true);
                            }}
                            className="text-[#1a73e8] font-medium hover:underline underline-offset-2 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                          >
                            CRII Event Consent
                          </button>
                          .
                        </span>
                      </label>
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] sm:text-xs font-medium flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                          <span>{submitError}</span>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={
                        !formik.values.consent ||
                        formik.isSubmitting ||
                        refidStatus !== "valid"
                      }
                      className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-3.5 px-4 sm:px-6 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 text-[13px] sm:text-base cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group outline-none focus:outline-none focus-visible:outline-none"
                    >
                      {formik.isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Submitting School Registration...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Official Event Registration</span>
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-slate-500 gap-2 px-1">
                      <p className="flex items-center gap-1.5 text-center sm:text-left">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 inline" />
                        <span>
                          Confidential institutional data protected under CRII
                          Data Privacy Policy.
                        </span>
                      </p>
                      <p className="text-slate-400 text-center sm:text-right">
                        Queries? Contact{" "}
                        <span className="font-medium text-slate-600">
                          support@careerreadyindia.com
                        </span>
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Google-style Scrollable Event Consent Popup */}
      <AnimatePresence>
        {consentModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setConsentModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consent-dialog-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-lg max-h-[82vh] rounded-[28px] shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden"
            >
              {/* Dialog Header */}
              <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-4 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      id="consent-dialog-title"
                      className="text-base sm:text-lg font-semibold text-[#1f1f1f] leading-snug"
                    >
                      CRII Event Registration Consent
                    </h3>
                    <p className="text-xs text-[#444746] mt-0.5">
                      Institutional authorization &amp; participation guidelines
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setConsentModalOpen(false)}
                  aria-label="Close consent dialog"
                  className="p-2 -mr-2 -mt-1 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer outline-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Consent Body */}
              <div className="px-6 py-4 overflow-y-auto space-y-5 text-[13px] sm:text-sm text-[#444746] leading-relaxed">
                {CONSENT_SECTIONS.map((sec) => (
                  <section key={sec.title} className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-[#1f1f1f]">
                      {sec.title}
                    </h4>
                    <p>{sec.body}</p>
                    {sec.bullets && (
                      <ul className="space-y-1.5 pt-1">
                        {sec.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs sm:text-[13px] text-[#444746]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#1a73e8] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                <div className="rounded-2xl bg-[#f8f9fa] border border-slate-200/70 p-3.5 flex items-start gap-2.5 text-xs text-[#444746]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <p>
                    Questions? Contact{" "}
                    <a
                      href="mailto:support@careerreadyindia.com"
                      className="text-[#1a73e8] font-medium hover:underline"
                    >
                      support@careerreadyindia.com
                    </a>{" "}
                    before submitting.
                  </p>
                </div>
              </div>

              {/* Dialog Footer */}
              <div className="px-6 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConsentModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-[#1a73e8] hover:bg-[#e8f0fe]/70 transition-colors cursor-pointer outline-none"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    formik.setFieldValue("consent", true);
                    setConsentModalOpen(false);
                  }}
                  className="px-5 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#1a73e8] hover:bg-[#1765cc] text-white transition-colors cursor-pointer outline-none"
                >
                  I Agree
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RegisterForEvents;
