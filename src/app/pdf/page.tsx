"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Image from "next/image";
import "./pdf-editor.css";
import { COMPANY_CONFIG, INDIAN_STATES } from "@/lib/pdf/company-config";
import {
  InvoiceItem,
  InvoiceState,
  SavedItemRecord,
} from "@/lib/pdf/types";
import {
  calculateInvoice,
  formatCurrency,
  formatDate,
  todayISO,
} from "@/lib/pdf/calculations";
import {
  getSavedItems,
  saveSavedItem,
  deleteSavedItem,
} from "@/lib/pdf/saved-items";
import { generatePdfFromElement, printElement } from "@/lib/pdf/download";

const STORAGE_KEY = "ipeaze-invoice-draft-v1";

const DEFAULT_ITEM: Omit<InvoiceItem, "id"> = {
  description: "",
  sac: "998213",
  quantity: 1,
  rate: 0,
  discount: {
    type: "amount",
    value: 0,
  },
  tax: {
    rate: 18,
  },
};

function createInitialState(): InvoiceState {
  return {
    company: { ...COMPANY_CONFIG },
    customer: {
      name: "",
      companyName: "",
      mobile: "",
      email: "",
      address: "",
      state: COMPANY_CONFIG.state,
      stateCode: COMPANY_CONFIG.stateCode,
      gstin: "",
      pan: "",
    },
    invoice: {
      number: "TE-01",
      date: todayISO(),
      dueDate: "",
      paymentTerms: "",
      placeOfSupply: COMPANY_CONFIG.state,
      placeOfSupplyStateCode: COMPANY_CONFIG.stateCode,
    },
    items: [
      {
        id: `item-${Date.now()}-1`,
        description: "Trademark Application Filing – Class 35",
        sac: "998213",
        quantity: 1,
        rate: 4500,
        discount: { type: "amount", value: 0 },
        tax: { rate: 18 },
      },
    ],
    payment: {
      enabled: false,
      paidAmount: 0,
      status: "unpaid",
    },
    settings: {
      roundOff: true,
    },
  };
}

export default function PdfInvoicePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [saveStatus, setSaveStatus] = useState("Local draft");
  const [showCompany, setShowCompany] = useState(false);
  const [state, setState] = useState<InvoiceState>(createInitialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Saved items & dropdowns
  const [savedItems, setSavedItems] = useState<SavedItemRecord[]>([]);
  const [activeDropdownRowId, setActiveDropdownRowId] = useState<string | null>(null);
  const [dropdownSearch, setDropdownSearch] = useState("");

  // Saved items modal state
  const [isSavedItemsModalOpen, setIsSavedItemsModalOpen] = useState(false);
  const [editingSavedItem, setEditingSavedItem] = useState<SavedItemRecord | null>(null);
  const [savedItemForm, setSavedItemForm] = useState({
    name: "",
    description: "",
    sac: "998213",
    rate: "",
    tax: "18",
  });
  const [savedItemErrors, setSavedItemErrors] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<SavedItemRecord | null>(null);

  // Download / Print states
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Ref to invoice preview document
  const invoiceDocRef = useRef<HTMLDivElement>(null);

  // Toast helper
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Load theme and draft from localStorage
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("ipeaze-theme") as "dark" | "light";
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }

      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState((prev) => ({
          ...prev,
          ...parsed,
          company: { ...COMPANY_CONFIG },
          customer: { ...prev.customer, ...(parsed.customer || {}) },
          invoice: {
            ...prev.invoice,
            ...(parsed.invoice || {}),
            date: parsed.invoice?.date || todayISO(),
          },
          payment: { ...prev.payment, ...(parsed.payment || {}) },
          settings: { ...prev.settings, ...(parsed.settings || {}) },
          items:
            Array.isArray(parsed.items) && parsed.items.length > 0
              ? parsed.items
              : prev.items,
        }));
      }
    } catch {
      // Ignore
    }

    // Load saved templates
    getSavedItems().then((items) => setSavedItems(items));
  }, []);

  // Autosave draft to localStorage
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        setSaveStatus("Saved locally");
      } catch {
        // Ignore quota
      }
    }, 400);

    return () => clearTimeout(t);
  }, [state]);

  const handleThemeChange = (newTheme: "dark" | "light") => {
    setTheme(newTheme);
    try {
      localStorage.setItem("ipeaze-theme", newTheme);
    } catch {
      // Ignore
    }
  };

  // Calculations
  const calculated = useMemo(() => calculateInvoice(state), [state]);

  // Validation
  const validate = useCallback(() => {
    const errs: Record<string, string> = {};

    if (!state.customer.name.trim()) {
      errs.customerName = "Customer / business name is required.";
    }
    if (!state.invoice.number.trim()) {
      errs.invoiceNumber = "Invoice number is required.";
    }
    if (!state.invoice.date) {
      errs.invoiceDate = "Invoice date is required.";
    }

    const mobile = state.customer.mobile.trim();
    if (mobile && !/^\d{10}$/.test(mobile)) {
      errs.customerMobile = "Mobile number must contain exactly 10 digits.";
    }

    const email = state.customer.email.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.customerEmail = "Enter a valid email address.";
    }

    const gstin = state.customer.gstin.trim();
    if (gstin && !/^[0-9A-Z]{15}$/i.test(gstin)) {
      errs.customerGstin = "GSTIN must contain 15 alphanumeric characters.";
    }

    const pan = state.customer.pan.trim();
    if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(pan)) {
      errs.customerPan = "PAN format looks invalid (e.g. ABCDE1234F).";
    }

    if (!state.items.length) {
      errs.items = "Add at least one invoice item.";
    }

    state.items.forEach((item, idx) => {
      if (!item.description.trim()) {
        errs[`item-${item.id}-desc`] = `Item ${idx + 1}: description required.`;
      }
      if (Number(item.quantity) <= 0) {
        errs[`item-${item.id}-qty`] = `Item ${idx + 1}: quantity must be > 0.`;
      }
      if (Number(item.rate) < 0) {
        errs[`item-${item.id}-rate`] = `Item ${idx + 1}: rate cannot be negative.`;
      }
    });

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [state]);

  // Clear draft
  const handleClearDraft = () => {
    if (window.confirm("Are you sure you want to clear your local draft?")) {
      const fresh = createInitialState();
      setState(fresh);
      setErrors({});
      localStorage.removeItem(STORAGE_KEY);
      setSaveStatus("Draft cleared");
      showToast("Invoice draft cleared.");
    }
  };

  // Add Item row
  const handleAddItem = (overrides?: Partial<InvoiceItem>) => {
    const newItem: InvoiceItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      description: overrides?.description ?? DEFAULT_ITEM.description,
      sac: overrides?.sac ?? DEFAULT_ITEM.sac,
      quantity: overrides?.quantity ?? DEFAULT_ITEM.quantity,
      rate: overrides?.rate ?? DEFAULT_ITEM.rate,
      discount: overrides?.discount ?? { ...DEFAULT_ITEM.discount },
      tax: overrides?.tax ?? { ...DEFAULT_ITEM.tax },
    };
    setState((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  // Remove Item row
  const handleRemoveItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((x) => x.id !== id),
    }));
  };

  // Update item field
  const handleItemChange = (
    id: string,
    field: string,
    value: string | number
  ) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id !== id) return item;
        if (field === "discount.type") {
          return {
            ...item,
            discount: {
              ...item.discount,
              type: value as "amount" | "percentage",
            },
          };
        }
        if (field === "discount.value") {
          return {
            ...item,
            discount: {
              ...item.discount,
              value: Math.max(0, Number(value) || 0),
            },
          };
        }
        if (field === "tax.rate") {
          return {
            ...item,
            tax: { rate: Number(value) || 0 },
          };
        }
        return {
          ...item,
          [field]: value,
        };
      }),
    }));
  };

  // Apply saved template into a row
  const handleApplySavedItem = (rowId: string, template: SavedItemRecord) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id !== rowId) return item;
        return {
          ...item,
          description: template.description || template.name,
          sac: template.sac || item.sac,
          rate: template.rate ?? item.rate,
          tax: {
            rate: template.tax !== null ? template.tax : item.tax.rate,
          },
        };
      }),
    }));
    setActiveDropdownRowId(null);
    setDropdownSearch("");
    showToast(`Applied "${template.name}"`);
  };

  // Download PDF using html2canvas-pro & jspdf (free-invoice method)
  const handleDownloadPdf = async () => {
    const isValid = validate();
    if (!isValid) {
      showToast("Please complete all required fields before downloading.");
      return;
    }

    if (!invoiceDocRef.current) {
      showToast("Invoice template is not ready.");
      return;
    }

    setIsGeneratingPdf(true);
    showToast("Generating high-resolution PDF...");

    try {
      const invoiceNumberClean =
        state.invoice.number.replace(/[^a-zA-Z0-9-_]/g, "-").trim() || "TE-01";
      const filename = `Invoice-${invoiceNumberClean}.pdf`;

      await generatePdfFromElement(invoiceDocRef.current, filename);
      showToast("PDF downloaded successfully!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      showToast("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Print using free-invoice method
  const handlePrint = () => {
    const isValid = validate();
    if (!isValid) {
      showToast("Please complete all required fields before printing.");
      return;
    }

    if (!invoiceDocRef.current) {
      showToast("Invoice template is not ready.");
      return;
    }

    printElement(invoiceDocRef.current, state.invoice.number || "Invoice");
  };

  // Saved items modal actions
  const openSavedItemsModal = () => {
    setEditingSavedItem(null);
    setSavedItemForm({
      name: "",
      description: "",
      sac: "998213",
      rate: "",
      tax: "18",
    });
    setSavedItemErrors({});
    setIsSavedItemsModalOpen(true);
  };

  const startEditSavedItem = (item: SavedItemRecord) => {
    setEditingSavedItem(item);
    setSavedItemForm({
      name: item.name,
      description: item.description,
      sac: item.sac,
      rate: String(item.rate),
      tax: item.tax !== null ? String(item.tax) : "18",
    });
    setSavedItemErrors({});
  };

  const cancelEditSavedItem = () => {
    setEditingSavedItem(null);
    setSavedItemForm({
      name: "",
      description: "",
      sac: "998213",
      rate: "",
      tax: "18",
    });
    setSavedItemErrors({});
  };

  const handleSaveSavedItem = async () => {
    const errs: Record<string, string> = {};
    if (!savedItemForm.name.trim()) errs.name = "Name is required.";
    if (!savedItemForm.description.trim()) errs.description = "Description is required.";
    if (isNaN(Number(savedItemForm.rate)) || Number(savedItemForm.rate) < 0) {
      errs.rate = "Enter a valid positive rate.";
    }

    if (Object.keys(errs).length > 0) {
      setSavedItemErrors(errs);
      return;
    }

    const saved = await saveSavedItem({
      id: editingSavedItem?.id,
      name: savedItemForm.name,
      description: savedItemForm.description,
      sac: savedItemForm.sac,
      rate: Number(savedItemForm.rate) || 0,
      tax: Number(savedItemForm.tax) || 0,
    });

    const updated = await getSavedItems();
    setSavedItems(updated);
    cancelEditSavedItem();
    showToast(editingSavedItem ? `Updated "${saved.name}"` : `Added "${saved.name}"`);
  };

  const handleConfirmDeleteSavedItem = async () => {
    if (!deleteTarget) return;
    await deleteSavedItem(deleteTarget.id);
    const updated = await getSavedItems();
    setSavedItems(updated);
    showToast(`Deleted "${deleteTarget.name}"`);
    setDeleteTarget(null);
  };

  return (
    <div className="ipeaze-app" data-theme={theme}>
      {/* App Header */}
      <header className="ipeaze-header">
        <div className="ipeaze-brand">
          <div className="ipeaze-brand-mark" aria-hidden="true">
            IP
          </div>
          <div>
            <div className="ipeaze-brand-name">IPEaze</div>
            <div className="ipeaze-brand-subtitle">
              Invoice &amp; Business Workspace
            </div>
          </div>
        </div>

        <div className="ipeaze-header-actions">
          <span className="ipeaze-save-state" aria-live="polite">
            {saveStatus}
          </span>

          <div className="ipeaze-theme-selector" role="group" aria-label="Theme">
            <button
              type="button"
              className={`ipeaze-theme-btn ${theme === "dark" ? "is-active" : ""}`}
              onClick={() => handleThemeChange("dark")}
              aria-pressed={theme === "dark"}
            >
              <span aria-hidden="true">☾</span> Dark
            </button>
            <button
              type="button"
              className={`ipeaze-theme-btn ${theme === "light" ? "is-active" : ""}`}
              onClick={() => handleThemeChange("light")}
              aria-pressed={theme === "light"}
            >
              <span aria-hidden="true">☀</span> Light
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="ipeaze-workspace">
        {/* Page Heading & Actions */}
        <section className="ipeaze-page-heading">
          <div>
            <p className="ipeaze-eyebrow">Billing</p>
            <h1>Create Invoice</h1>
            <p className="ipeaze-page-description">
              Prepare a professional invoice using a structured local draft. Print
              or download the invoice directly from the actions above.
            </p>
          </div>
          <div className="ipeaze-heading-actions">
            <button
              type="button"
              className="ipeaze-btn ipeaze-btn-danger"
              onClick={handleClearDraft}
            >
              <span aria-hidden="true">↺</span>
              Clear Draft
            </button>
            <button
              type="button"
              className="ipeaze-btn ipeaze-btn-secondary"
              onClick={handlePrint}
            >
              <span aria-hidden="true">🖨</span>
              Print
            </button>
            <button
              type="button"
              className="ipeaze-btn ipeaze-btn-primary"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
            >
              <span aria-hidden="true">{isGeneratingPdf ? "⏳" : "↓"}</span>
              {isGeneratingPdf ? "Generating..." : "Download"}
            </button>
          </div>
        </section>

        {/* Company Card */}
        <section className="ipeaze-card">
          <div className="ipeaze-section-heading">
            <div>
              <p className="ipeaze-section-kicker">Business</p>
              <h2>Company</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="ipeaze-status-badge">Configured</span>
              <button
                type="button"
                className="ipeaze-compact-link"
                onClick={() => setShowCompany(!showCompany)}
                aria-expanded={showCompany}
              >
                {showCompany ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {showCompany && (
            <div className="ipeaze-company-summary">
              <Image
                src={COMPANY_CONFIG.logoPath}
                alt={COMPANY_CONFIG.name}
                width={54}
                height={54}
                className="ipeaze-company-logo-img"
              />
              <div className="ipeaze-company-details">
                <strong>{COMPANY_CONFIG.name}</strong>
                <span>{COMPANY_CONFIG.address}</span>
                <span>
                  {COMPANY_CONFIG.phone} &nbsp;|&nbsp; {COMPANY_CONFIG.email} &nbsp;|&nbsp;{" "}
                  {COMPANY_CONFIG.website}
                </span>
                <span>
                  GSTIN: {COMPANY_CONFIG.gstin} &nbsp;|&nbsp; PAN:{" "}
                  {COMPANY_CONFIG.pan}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Customer & Document Information Grid */}
        <div className="ipeaze-form-grid-two">
          {/* Customer / Bill To Card */}
          <section className="ipeaze-card">
            <div className="ipeaze-section-heading">
              <div>
                <p className="ipeaze-section-kicker">Customer</p>
                <h2>Bill To</h2>
              </div>
            </div>

            <div className="ipeaze-field-grid">
              <label className="ipeaze-field ipeaze-field-span-2">
                <span>
                  Customer / Business Name <em>*</em>
                </span>
                <input
                  type="text"
                  className="ipeaze-input"
                  placeholder="e.g. Elegant Inn Hospitality LLP"
                  value={state.customer.name}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customer: { ...prev.customer, name: e.target.value },
                    }))
                  }
                />
                {errors.customerName && (
                  <small className="ipeaze-field-error">
                    {errors.customerName}
                  </small>
                )}
              </label>

              <label className="ipeaze-field">
                <span>Mobile</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className="ipeaze-input"
                  placeholder="e.g. 9876543210"
                  value={state.customer.mobile}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customer: { ...prev.customer, mobile: e.target.value },
                    }))
                  }
                />
                {errors.customerMobile && (
                  <small className="ipeaze-field-error">
                    {errors.customerMobile}
                  </small>
                )}
              </label>

              <label className="ipeaze-field">
                <span>Email</span>
                <input
                  type="email"
                  className="ipeaze-input"
                  placeholder="customer@example.com"
                  value={state.customer.email}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customer: { ...prev.customer, email: e.target.value },
                    }))
                  }
                />
                {errors.customerEmail && (
                  <small className="ipeaze-field-error">
                    {errors.customerEmail}
                  </small>
                )}
              </label>

              <label className="ipeaze-field ipeaze-field-span-2">
                <span>Address</span>
                <textarea
                  rows={3}
                  className="ipeaze-textarea"
                  placeholder="Customer billing address"
                  value={state.customer.address}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customer: { ...prev.customer, address: e.target.value },
                    }))
                  }
                />
              </label>

              <label className="ipeaze-field">
                <span>State</span>
                <select
                  className="ipeaze-select"
                  value={state.customer.stateCode}
                  onChange={(e) => {
                    const found = INDIAN_STATES.find(
                      (s) => s.code === e.target.value
                    );
                    setState((prev) => ({
                      ...prev,
                      customer: {
                        ...prev.customer,
                        stateCode: e.target.value,
                        state: found ? found.name : prev.customer.state,
                      },
                    }));
                  }}
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} - {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="ipeaze-field">
                <span>Place of Supply</span>
                <select
                  className="ipeaze-select"
                  value={state.invoice.placeOfSupplyStateCode}
                  onChange={(e) => {
                    const found = INDIAN_STATES.find(
                      (s) => s.code === e.target.value
                    );
                    setState((prev) => ({
                      ...prev,
                      invoice: {
                        ...prev.invoice,
                        placeOfSupplyStateCode: e.target.value,
                        placeOfSupply: found
                          ? found.name
                          : prev.invoice.placeOfSupply,
                      },
                    }));
                  }}
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} - {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="ipeaze-field">
                <span>GSTIN</span>
                <input
                  type="text"
                  maxLength={15}
                  className="ipeaze-input"
                  placeholder="Optional GSTIN"
                  value={state.customer.gstin}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customer: {
                        ...prev.customer,
                        gstin: e.target.value.toUpperCase(),
                      },
                    }))
                  }
                />
                {errors.customerGstin && (
                  <small className="ipeaze-field-error">
                    {errors.customerGstin}
                  </small>
                )}
              </label>

              <label className="ipeaze-field">
                <span>PAN</span>
                <input
                  type="text"
                  maxLength={10}
                  className="ipeaze-input"
                  placeholder="Optional PAN"
                  value={state.customer.pan}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customer: {
                        ...prev.customer,
                        pan: e.target.value.toUpperCase(),
                      },
                    }))
                  }
                />
                {errors.customerPan && (
                  <small className="ipeaze-field-error">
                    {errors.customerPan}
                  </small>
                )}
              </label>
            </div>
          </section>

          {/* Document / Invoice Information Card */}
          <section className="ipeaze-card">
            <div className="ipeaze-section-heading">
              <div>
                <p className="ipeaze-section-kicker">Document</p>
                <h2>Invoice Information</h2>
              </div>
            </div>

            <div className="ipeaze-field-grid">
              <label className="ipeaze-field">
                <span>
                  Invoice Number <em>*</em>
                </span>
                <input
                  type="text"
                  className="ipeaze-input"
                  placeholder="TE-01"
                  value={state.invoice.number}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      invoice: { ...prev.invoice, number: e.target.value },
                    }))
                  }
                />
                {errors.invoiceNumber && (
                  <small className="ipeaze-field-error">
                    {errors.invoiceNumber}
                  </small>
                )}
              </label>

              <label className="ipeaze-field">
                <span>
                  Invoice Date <em>*</em>
                </span>
                <input
                  type="date"
                  className="ipeaze-input"
                  value={state.invoice.date}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      invoice: { ...prev.invoice, date: e.target.value },
                    }))
                  }
                />
                {errors.invoiceDate && (
                  <small className="ipeaze-field-error">
                    {errors.invoiceDate}
                  </small>
                )}
              </label>

              <label className="ipeaze-field">
                <span>Due Date</span>
                <input
                  type="date"
                  className="ipeaze-input"
                  value={state.invoice.dueDate}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      invoice: { ...prev.invoice, dueDate: e.target.value },
                    }))
                  }
                />
              </label>

              <label className="ipeaze-field">
                <span>Payment Terms</span>
                <select
                  className="ipeaze-select"
                  value={state.invoice.paymentTerms}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      invoice: { ...prev.invoice, paymentTerms: e.target.value },
                    }))
                  }
                >
                  <option value="">Select terms</option>
                  <option value="Due on receipt">Due on receipt</option>
                  <option value="Due within 7 days">Due within 7 days</option>
                  <option value="Due within 15 days">Due within 15 days</option>
                  <option value="Due within 30 days">Due within 30 days</option>
                </select>
              </label>
            </div>
          </section>
        </div>

        {/* Invoice Items Card */}
        <section className="ipeaze-card">
          <div className="ipeaze-section-heading">
            <div>
              <p className="ipeaze-section-kicker">Services</p>
              <h2>Invoice Items</h2>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="ipeaze-btn ipeaze-btn-secondary"
                onClick={() => handleAddItem()}
              >
                <span aria-hidden="true">+</span>
                Add Invoice Item
              </button>
              <button
                type="button"
                className="ipeaze-btn ipeaze-btn-primary"
                onClick={openSavedItemsModal}
              >
                <span aria-hidden="true">★</span>
                Add Item
              </button>
            </div>
          </div>

          {state.items.length === 0 ? (
            <div className="ipeaze-empty-items">
              <div className="ipeaze-empty-icon" aria-hidden="true">
                ＋
              </div>
              <strong>No invoice items</strong>
              <span style={{ margin: "4px 0 14px", fontSize: "13px" }}>
                Add a service to start calculating the invoice.
              </span>
              <button
                type="button"
                className="ipeaze-btn ipeaze-btn-secondary"
                onClick={() => handleAddItem()}
              >
                Add first item
              </button>
            </div>
          ) : (
            <div className="ipeaze-items-table-wrap">
              <table className="ipeaze-items-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>SAC</th>
                    <th>Qty</th>
                    <th>Rate</th>
                    <th>Discount</th>
                    <th>Tax</th>
                    <th style={{ textAlign: "right" }}>Total</th>
                    <th aria-label="Actions"></th>
                  </tr>
                </thead>
                <tbody>
                  {state.items.map((item) => {
                    const rowResult = calculated.items.find(
                      (x) => x.id === item.id
                    );
                    const isDropdownOpen = activeDropdownRowId === item.id;
                    const filteredSavedItems = savedItems.filter((s) => {
                      if (!dropdownSearch.trim()) return true;
                      const q = dropdownSearch.toLowerCase();
                      return (
                        s.name.toLowerCase().includes(q) ||
                        s.description.toLowerCase().includes(q)
                      );
                    });

                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="ipeaze-item-desc-wrap">
                            <div className="ipeaze-item-desc-group">
                              <textarea
                                className="ipeaze-textarea"
                                rows={2}
                                placeholder="Service description"
                                value={item.description}
                                onChange={(e) =>
                                  handleItemChange(
                                    item.id,
                                    "description",
                                    e.target.value
                                  )
                                }
                              />
                              <button
                                type="button"
                                className="ipeaze-picker-btn"
                                title="Pick from saved templates"
                                onClick={() => {
                                  setActiveDropdownRowId(
                                    isDropdownOpen ? null : item.id
                                  );
                                  setDropdownSearch("");
                                }}
                              >
                                ▾
                              </button>
                            </div>
                            {errors[`item-${item.id}-desc`] && (
                              <small className="ipeaze-field-error">
                                {errors[`item-${item.id}-desc`]}
                              </small>
                            )}

                            {isDropdownOpen && (
                              <div className="ipeaze-dropdown-menu">
                                <div className="ipeaze-dropdown-search">
                                  <input
                                    type="text"
                                    placeholder="Search saved items..."
                                    value={dropdownSearch}
                                    onChange={(e) =>
                                      setDropdownSearch(e.target.value)
                                    }
                                    autoFocus
                                  />
                                </div>
                                <div className="ipeaze-dropdown-list">
                                  {filteredSavedItems.length === 0 ? (
                                    <div
                                      style={{
                                        padding: "12px",
                                        textAlign: "center",
                                        color: "var(--text-muted)",
                                        fontSize: "12px",
                                      }}
                                    >
                                      No matching saved items.
                                    </div>
                                  ) : (
                                    filteredSavedItems.map((saved) => (
                                      <div
                                        key={saved.id}
                                        className="ipeaze-dropdown-item"
                                        onClick={() =>
                                          handleApplySavedItem(item.id, saved)
                                        }
                                      >
                                        <div className="ipeaze-dropdown-item-title">
                                          {saved.name}
                                        </div>
                                        <div className="ipeaze-dropdown-item-meta">
                                          <span>
                                            ₹
                                            {Number(
                                              saved.rate
                                            ).toLocaleString("en-IN")}{" "}
                                            • Tax {saved.tax ?? 18}%
                                          </span>
                                          <span>SAC {saved.sac}</span>
                                        </div>
                                      </div>
                                    ))
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </td>

                        <td>
                          <input
                            type="text"
                            className="ipeaze-input"
                            placeholder="998213"
                            value={item.sac}
                            onChange={(e) =>
                              handleItemChange(item.id, "sac", e.target.value)
                            }
                          />
                        </td>

                        <td>
                          <input
                            type="number"
                            min={1}
                            step={1}
                            className="ipeaze-input"
                            value={item.quantity}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "quantity",
                                Math.max(1, parseInt(e.target.value, 10) || 1)
                              )
                            }
                          />
                          {errors[`item-${item.id}-qty`] && (
                            <small className="ipeaze-field-error">
                              {errors[`item-${item.id}-qty`]}
                            </small>
                          )}
                        </td>

                        <td>
                          <input
                            type="number"
                            min={0}
                            step={0.01}
                            className="ipeaze-input"
                            value={item.rate === 0 ? "" : item.rate}
                            placeholder="0"
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "rate",
                                parseFloat(e.target.value) || 0
                              )
                            }
                          />
                          {errors[`item-${item.id}-rate`] && (
                            <small className="ipeaze-field-error">
                              {errors[`item-${item.id}-rate`]}
                            </small>
                          )}
                        </td>

                        <td>
                          <div className="ipeaze-discount-control">
                            <input
                              type="number"
                              min={0}
                              step={0.01}
                              className="ipeaze-input"
                              value={
                                item.discount.value === 0
                                  ? ""
                                  : item.discount.value
                              }
                              placeholder="0"
                              onChange={(e) =>
                                handleItemChange(
                                  item.id,
                                  "discount.value",
                                  parseFloat(e.target.value) || 0
                                )
                              }
                            />
                            <select
                              className="ipeaze-select"
                              value={item.discount.type}
                              onChange={(e) =>
                                handleItemChange(
                                  item.id,
                                  "discount.type",
                                  e.target.value
                                )
                              }
                            >
                              <option value="amount">₹ Amount</option>
                              <option value="percentage">% Percent</option>
                            </select>
                          </div>
                        </td>

                        <td>
                          <select
                            className="ipeaze-select"
                            value={item.tax.rate}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "tax.rate",
                                Number(e.target.value) || 0
                              )
                            }
                          >
                            <option value={0}>0%</option>
                            <option value={5}>5%</option>
                            <option value={12}>12%</option>
                            <option value={18}>18%</option>
                            <option value={28}>28%</option>
                            <option value={40}>40%</option>
                          </select>
                        </td>

                        <td className="ipeaze-item-total-cell">
                          <strong>
                            {formatCurrency(
                              rowResult?.calculated.totalPaise || 0
                            )}
                          </strong>
                          <small>
                            {formatCurrency(
                              rowResult?.calculated.taxablePaise || 0
                            )}{" "}
                            taxable
                          </small>
                        </td>

                        <td style={{ textAlign: "center" }}>
                          <button
                            type="button"
                            className="ipeaze-icon-btn danger"
                            title="Remove item"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Optional Actions: Payment & Round-off */}
        <div className="ipeaze-optional-actions">
          <button
            type="button"
            className="ipeaze-optional-action"
            onClick={() =>
              setState((prev) => ({
                ...prev,
                payment: { ...prev.payment, enabled: !prev.payment.enabled },
              }))
            }
          >
            <div className="ipeaze-optional-action-icon">₹</div>
            <div className="ipeaze-optional-action-copy">
              <span>Payment Details</span>
              <small>
                {state.payment.enabled ? "Enabled" : "Add payment collection"}
              </small>
            </div>
          </button>

          <button
            type="button"
            className="ipeaze-optional-action"
            onClick={() =>
              setState((prev) => ({
                ...prev,
                settings: {
                  ...prev.settings,
                  roundOff: !prev.settings.roundOff,
                },
              }))
            }
          >
            <div className="ipeaze-optional-action-icon">≈</div>
            <div className="ipeaze-optional-action-copy">
              <span>Round-off</span>
              <small>
                {state.settings.roundOff ? "Enabled (Exact ₹)" : "Disabled"}
              </small>
            </div>
          </button>
        </div>

        {/* Payment Card (if enabled) */}
        {state.payment.enabled && (
          <section className="ipeaze-card">
            <div className="ipeaze-section-heading">
              <div>
                <p className="ipeaze-section-kicker">Collection</p>
                <h2>Payment Information</h2>
              </div>
              <button
                type="button"
                className="ipeaze-icon-btn"
                title="Hide payment card"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    payment: { ...prev.payment, enabled: false },
                  }))
                }
              >
                ×
              </button>
            </div>

            <div className="ipeaze-field-grid">
              <label className="ipeaze-field">
                <span>Paid Amount (₹)</span>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  className="ipeaze-input"
                  value={
                    state.payment.paidAmount === 0 ? "" : state.payment.paidAmount
                  }
                  placeholder="0.00"
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      payment: {
                        ...prev.payment,
                        paidAmount: parseFloat(e.target.value) || 0,
                      },
                    }))
                  }
                />
              </label>

              <label className="ipeaze-field">
                <span>Payment Status</span>
                <select
                  className="ipeaze-select"
                  value={state.payment.status}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      payment: {
                        ...prev.payment,
                        status: e.target.value as "unpaid" | "partial" | "paid",
                      },
                    }))
                  }
                >
                  <option value="unpaid">Unpaid</option>
                  <option value="partial">Partially Paid</option>
                  <option value="paid">Paid</option>
                </select>
              </label>
            </div>
          </section>
        )}

        {/* Invoice Summary Card */}
        <section className="ipeaze-totals-card">
          <div className="ipeaze-totals-heading">
            <div>
              <p className="ipeaze-section-kicker">Calculation</p>
              <h2>Invoice Summary</h2>
            </div>
            <span className="ipeaze-status-badge">Ready</span>
          </div>

          <div className="ipeaze-summary-grid">
            <div className="ipeaze-summary-row">
              <span>Basic Amount</span>
              <strong>{formatCurrency(calculated.totals.basicPaise)}</strong>
            </div>

            <div className="ipeaze-summary-row">
              <span>Total Discount</span>
              <strong>{formatCurrency(calculated.totals.discountPaise)}</strong>
            </div>

            <div className="ipeaze-summary-row">
              <span>Taxable Amount</span>
              <strong>{formatCurrency(calculated.totals.taxablePaise)}</strong>
            </div>

            {calculated.totals.cgstPaise > 0 && (
              <div className="ipeaze-summary-row">
                <span>CGST</span>
                <strong>{formatCurrency(calculated.totals.cgstPaise)}</strong>
              </div>
            )}

            {calculated.totals.sgstPaise > 0 && (
              <div className="ipeaze-summary-row">
                <span>SGST</span>
                <strong>{formatCurrency(calculated.totals.sgstPaise)}</strong>
              </div>
            )}

            {calculated.totals.igstPaise > 0 && (
              <div className="ipeaze-summary-row">
                <span>IGST</span>
                <strong>{formatCurrency(calculated.totals.igstPaise)}</strong>
              </div>
            )}

            <div className="ipeaze-summary-row ipeaze-summary-row-emphasis">
              <span>GST Total</span>
              <strong>{formatCurrency(calculated.totals.taxPaise)}</strong>
            </div>

            <div className="ipeaze-summary-row">
              <span>Calculated Total</span>
              <strong>
                {formatCurrency(calculated.totals.calculatedTotalPaise)}
              </strong>
            </div>

            <div className="ipeaze-summary-row">
              <span>Round Off</span>
              <strong>{formatCurrency(calculated.totals.roundOffPaise)}</strong>
            </div>

            <div className="ipeaze-summary-row ipeaze-summary-row-total">
              <span>Net Payable</span>
              <strong>{formatCurrency(calculated.totals.netPayablePaise)}</strong>
            </div>

            {state.payment.enabled && (
              <>
                <div
                  className="ipeaze-summary-row"
                  style={{
                    paddingTop: "8px",
                    borderTop: "1px dashed var(--border)",
                  }}
                >
                  <span>Paid Amount</span>
                  <strong>{formatCurrency(calculated.totals.paidPaise)}</strong>
                </div>
                <div className="ipeaze-summary-row">
                  <span>Balance Due</span>
                  <strong style={{ color: "var(--warning)" }}>
                    {formatCurrency(calculated.totals.balancePaise)}
                  </strong>
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="ipeaze-footer">
        <span>IPEaze V1</span>
        <span>Local-only invoice workspace • No server connection</span>
      </footer>

      {/* Toast Notification */}
      {toastMessage && <div className="ipeaze-toast">{toastMessage}</div>}

      {/* Saved Items Management Modal */}
      {isSavedItemsModalOpen && (
        <div
          className="ipeaze-modal-backdrop"
          onClick={() => setIsSavedItemsModalOpen(false)}
        >
          <div
            className="ipeaze-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="ipeaze-modal-header">
              <div>
                <h2 className="ipeaze-modal-title">Saved Items</h2>
                <p className="ipeaze-modal-subtitle">
                  Manage reusable service and item templates stored locally.
                </p>
              </div>
              <button
                type="button"
                className="ipeaze-modal-close-btn"
                onClick={() => setIsSavedItemsModalOpen(false)}
              >
                ×
              </button>
            </header>

            <div className="ipeaze-modal-body">
              {/* Form to add or edit item */}
              <div
                style={{
                  padding: "16px",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  background: "var(--bg-surface-elevated)",
                }}
              >
                <h3 style={{ margin: "0 0 14px", fontSize: "15px" }}>
                  {editingSavedItem ? "Edit Saved Item" : "Add Saved Item"}
                </h3>

                <div className="ipeaze-field-grid">
                  <label className="ipeaze-field ipeaze-field-span-2">
                    <span>
                      Name <em>*</em>
                    </span>
                    <input
                      type="text"
                      className="ipeaze-input"
                      placeholder="e.g. Trademark Application – Class 35"
                      value={savedItemForm.name}
                      onChange={(e) =>
                        setSavedItemForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                    {savedItemErrors.name && (
                      <small className="ipeaze-field-error">
                        {savedItemErrors.name}
                      </small>
                    )}
                  </label>

                  <label className="ipeaze-field ipeaze-field-span-2">
                    <span>
                      Description <em>*</em>
                    </span>
                    <textarea
                      rows={2}
                      className="ipeaze-textarea"
                      placeholder="Full service description"
                      value={savedItemForm.description}
                      onChange={(e) =>
                        setSavedItemForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                    />
                    {savedItemErrors.description && (
                      <small className="ipeaze-field-error">
                        {savedItemErrors.description}
                      </small>
                    )}
                  </label>

                  <label className="ipeaze-field">
                    <span>SAC</span>
                    <input
                      type="text"
                      className="ipeaze-input"
                      placeholder="998213"
                      value={savedItemForm.sac}
                      onChange={(e) =>
                        setSavedItemForm((p) => ({ ...p, sac: e.target.value }))
                      }
                    />
                  </label>

                  <label className="ipeaze-field">
                    <span>
                      Rate (₹) <em>*</em>
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={0.01}
                      className="ipeaze-input"
                      placeholder="5000"
                      value={savedItemForm.rate}
                      onChange={(e) =>
                        setSavedItemForm((p) => ({ ...p, rate: e.target.value }))
                      }
                    />
                    {savedItemErrors.rate && (
                      <small className="ipeaze-field-error">
                        {savedItemErrors.rate}
                      </small>
                    )}
                  </label>

                  <label className="ipeaze-field">
                    <span>Tax</span>
                    <select
                      className="ipeaze-select"
                      value={savedItemForm.tax}
                      onChange={(e) =>
                        setSavedItemForm((p) => ({ ...p, tax: e.target.value }))
                      }
                    >
                      <option value="0">0%</option>
                      <option value="5">5%</option>
                      <option value="12">12%</option>
                      <option value="18">18%</option>
                      <option value="28">28%</option>
                      <option value="40">40%</option>
                    </select>
                  </label>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                    marginTop: "16px",
                  }}
                >
                  {editingSavedItem && (
                    <button
                      type="button"
                      className="ipeaze-btn ipeaze-btn-secondary"
                      onClick={cancelEditSavedItem}
                    >
                      Cancel Edit
                    </button>
                  )}
                  <button
                    type="button"
                    className="ipeaze-btn ipeaze-btn-primary"
                    onClick={handleSaveSavedItem}
                  >
                    {editingSavedItem ? "Update Item" : "Add Item"}
                  </button>
                </div>
              </div>

              {/* List of saved templates */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: "15px" }}>
                    Saved Templates ({savedItems.length})
                  </h3>
                </div>

                <div className="ipeaze-saved-items-grid">
                  {savedItems.map((item) => (
                    <div key={item.id} className="ipeaze-saved-item-card">
                      <div className="ipeaze-saved-item-info">
                        <strong>{item.name}</strong>
                        <span>
                          ₹{Number(item.rate).toLocaleString("en-IN")} • SAC{" "}
                          {item.sac} • Tax {item.tax ?? 18}%
                        </span>
                      </div>
                      <div className="ipeaze-saved-item-actions">
                        <button
                          type="button"
                          className="ipeaze-btn ipeaze-btn-secondary"
                          style={{ minHeight: "30px", padding: "0 10px" }}
                          onClick={() => startEditSavedItem(item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ipeaze-btn ipeaze-btn-danger"
                          style={{ minHeight: "30px", padding: "0 10px" }}
                          onClick={() => setDeleteTarget(item)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <footer className="ipeaze-modal-footer">
              <button
                type="button"
                className="ipeaze-btn ipeaze-btn-secondary"
                onClick={() => setIsSavedItemsModalOpen(false)}
              >
                Close
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="ipeaze-modal-backdrop"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="ipeaze-modal-dialog ipeaze-modal-dialog-confirm"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="ipeaze-modal-header">
              <h2 className="ipeaze-modal-title">Delete Saved Item?</h2>
              <button
                type="button"
                className="ipeaze-modal-close-btn"
                onClick={() => setDeleteTarget(null)}
              >
                ×
              </button>
            </header>
            <div className="ipeaze-modal-body">
              <p style={{ margin: 0 }}>
                Are you sure you want to delete: <br />
                <strong style={{ color: "var(--accent)" }}>
                  {deleteTarget.name}
                </strong>
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: "var(--error)" }}>
                This action cannot be undone.
              </p>
            </div>
            <footer className="ipeaze-modal-footer">
              <button
                type="button"
                className="ipeaze-btn ipeaze-btn-secondary"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="ipeaze-btn ipeaze-btn-danger"
                onClick={handleConfirmDeleteSavedItem}
              >
                Delete
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* =========================================================
       * HIDDEN HIGH-FIDELITY TAX INVOICE PRINT & PDF RENDER CONTAINER
       * Conforms to the standard A4 dimension and layout
       * ========================================================= */}
      <div id="printDocumentContainer" style={{ display: "none" }}>
        <article
          className="invoice-document"
          id="invoiceDocument"
          ref={invoiceDocRef}
          aria-label="Invoice preview"
        >
          {/* Header */}
          <header className="invoice-doc-header">
            <div className="invoice-brand-block">
              <div className="invoice-brand-row">
                <Image
                  src={COMPANY_CONFIG.logoPath}
                  alt={COMPANY_CONFIG.name}
                  width={38}
                  height={38}
                  className="invoice-company-logo"
                  unoptimized
                />
                <div className="invoice-brand-copy">
                  <div className="invoice-brand">
                    <span>{COMPANY_CONFIG.name}</span>
                  </div>
                  <div className="invoice-doc-type">TAX INVOICE</div>
                </div>
              </div>
              <div className="invoice-company-details">
                <div>{COMPANY_CONFIG.address}</div>
                <div>
                  {[COMPANY_CONFIG.phone, COMPANY_CONFIG.email]
                    .filter(Boolean)
                    .join("  |  ")}
                </div>
                <div>
                  {[
                    COMPANY_CONFIG.gstin ? `GSTIN: ${COMPANY_CONFIG.gstin}` : "",
                    COMPANY_CONFIG.pan ? `PAN: ${COMPANY_CONFIG.pan}` : "",
                  ]
                    .filter(Boolean)
                    .join("  |  ")}
                </div>
              </div>
            </div>

            <div className="invoice-doc-meta">
              <div data-preview-row>
                <span>Invoice No.</span>
                <strong>{state.invoice.number || "-"}</strong>
              </div>
              <div data-preview-row>
                <span>Invoice Date</span>
                <strong>{formatDate(state.invoice.date)}</strong>
              </div>
              {state.invoice.dueDate && (
                <div data-preview-row>
                  <span>Due Date</span>
                  <strong>{formatDate(state.invoice.dueDate)}</strong>
                </div>
              )}
            </div>
          </header>

          {/* Parties */}
          <section className="invoice-parties">
            <div className="invoice-party">
              <div className="invoice-section-label">Billed To</div>
              <strong className="invoice-customer-name">
                {state.customer.name || "Customer Name"}
              </strong>
              {state.customer.companyName && (
                <div>{state.customer.companyName}</div>
              )}
              {state.customer.address && (
                <div style={{ whiteSpace: "pre-line" }}>
                  {state.customer.address}
                </div>
              )}
              {state.customer.mobile && <div>{state.customer.mobile}</div>}
              {state.customer.email && <div>{state.customer.email}</div>}
              <div className="preview-tax-line">
                {state.customer.gstin && (
                  <span>GSTIN: {state.customer.gstin}</span>
                )}
                {state.customer.pan && <span>PAN: {state.customer.pan}</span>}
              </div>
            </div>

            <div className="invoice-party invoice-party-right">
              <div className="invoice-section-label">Invoice Details</div>
              <div data-preview-row>
                <span>Place of Supply</span>
                <strong>
                  {state.invoice.placeOfSupplyStateCode
                    ? `${state.invoice.placeOfSupplyStateCode} - ${state.invoice.placeOfSupply}`
                    : state.invoice.placeOfSupply}
                </strong>
              </div>
              {state.invoice.paymentTerms && (
                <div data-preview-row>
                  <span>Payment Terms</span>
                  <strong>{state.invoice.paymentTerms}</strong>
                </div>
              )}
            </div>
          </section>

          {/* Items Table */}
          <section className="invoice-items-section">
            <table className="invoice-items-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Description</th>
                  <th>SAC</th>
                  <th>Qty</th>
                  <th className="numeric">Rate</th>
                  <th className="numeric">Discount</th>
                  <th className="numeric">Tax</th>
                  <th className="numeric">Amount</th>
                </tr>
              </thead>
              <tbody>
                {calculated.items.map((item, idx) => (
                  <tr key={item.id}>
                    <td>{idx + 1}</td>
                    <td style={{ whiteSpace: "pre-line" }}>
                      {item.description}
                    </td>
                    <td>{item.sac}</td>
                    <td>{item.quantity}</td>
                    <td className="numeric">
                      {formatCurrency(item.calculated.ratePaise)}
                    </td>
                    <td className="numeric">
                      {formatCurrency(item.calculated.discountPaise)}
                    </td>
                    <td className="numeric">
                      {formatCurrency(item.calculated.tax.totalTaxPaise)}
                    </td>
                    <td className="numeric">
                      {formatCurrency(item.calculated.totalPaise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Tax Summary & Totals */}
          <section className="invoice-summary-grid">
            <div className="invoice-tax-summary">
              <div className="invoice-section-label">Tax Summary</div>
              <table className="tax-summary-table">
                <thead>
                  <tr>
                    <th>Tax Rate</th>
                    <th className="numeric">Taxable</th>
                    <th className="numeric">CGST</th>
                    <th className="numeric">SGST</th>
                    <th className="numeric">Tax</th>
                  </tr>
                </thead>
                <tbody>
                  {calculated.taxGroups.map((g, idx) => (
                    <tr key={idx}>
                      <td>{g.rate.toFixed(2)}%</td>
                      <td className="numeric">
                        {formatCurrency(g.taxablePaise)}
                      </td>
                      <td className="numeric">
                        {formatCurrency(g.cgstPaise)}
                      </td>
                      <td className="numeric">
                        {formatCurrency(g.sgstPaise)}
                      </td>
                      <td className="numeric">
                        {formatCurrency(g.totalTaxPaise)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="invoice-totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatCurrency(calculated.totals.basicPaise)}</strong>
              </div>
              <div>
                <span>Discount</span>
                <strong>{formatCurrency(calculated.totals.discountPaise)}</strong>
              </div>
              <div>
                <span>Taxable Amount</span>
                <strong>{formatCurrency(calculated.totals.taxablePaise)}</strong>
              </div>
              <div>
                <span>GST</span>
                <strong>{formatCurrency(calculated.totals.taxPaise)}</strong>
              </div>
              <div>
                <span>Round Off</span>
                <strong>{formatCurrency(calculated.totals.roundOffPaise)}</strong>
              </div>
              <div className="invoice-grand-total">
                <span>Total</span>
                <strong>{formatCurrency(calculated.totals.netPayablePaise)}</strong>
              </div>
            </div>
          </section>

          {/* Bank & Payment Information */}
          <section className="invoice-footer-grid">
            <div className="preview-optional-section">
              <div className="invoice-section-label">Bank Details</div>
              <div style={{ display: "grid", gap: "2px", fontSize: "12px" }}>
                <div>
                  <span style={{ color: "#52606d" }}>Bank: </span>
                  <strong>{COMPANY_CONFIG.bank.name}</strong>
                </div>
                <div>
                  <span style={{ color: "#52606d" }}>A/C Name: </span>
                  <strong>{COMPANY_CONFIG.bank.accountName}</strong>
                </div>
                <div>
                  <span style={{ color: "#52606d" }}>A/C Number: </span>
                  <strong>{COMPANY_CONFIG.bank.accountNumber}</strong>
                </div>
                <div>
                  <span style={{ color: "#52606d" }}>IFSC Code: </span>
                  <strong>{COMPANY_CONFIG.bank.ifsc}</strong>
                </div>
              </div>
            </div>

            {state.payment.enabled && (
              <div className="preview-optional-section">
                <div className="invoice-section-label">Payment Information</div>
                <div style={{ display: "grid", gap: "2px", fontSize: "12px" }}>
                  <div>
                    <span style={{ color: "#52606d" }}>Status: </span>
                    <strong style={{ textTransform: "capitalize" }}>
                      {state.payment.status}
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: "#52606d" }}>Paid: </span>
                    <strong>{formatCurrency(calculated.totals.paidPaise)}</strong>
                  </div>
                  <div>
                    <span style={{ color: "#52606d" }}>Balance: </span>
                    <strong>
                      {formatCurrency(calculated.totals.balancePaise)}
                    </strong>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Terms & Conditions */}
          <section className="invoice-terms">
            <div className="invoice-section-label">Terms & Conditions</div>
            <ol>
              {COMPANY_CONFIG.terms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ol>
          </section>

          {/* Document Footer */}
          <footer className="invoice-doc-footer">
            <div style={{ color: "#7b8592" }}>
              This is a computer-generated invoice, no signature required.
            </div>
            <div className="invoice-thank-you">Thank you for your business.</div>
          </footer>
        </article>
      </div>
    </div>
  );
}
