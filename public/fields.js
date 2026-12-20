/* Baliraja Farm Fresh — Frozen vegetables supplier sheet.
   One list of fields, shared by the form (browser) and the server (Node).
   Field: [id, label, type, extra]
   type: t=text, tel=phone, n=number (extra = unit), yn=Yes/No, s=select (extra = options),
         m=multi-choice (extra = options), ta=long text, d=date
   A label ending in * is required. */
(function (sections) {
  if (typeof module !== "undefined" && module.exports) module.exports = sections;
  else window.SECTIONS = sections;
})([
  { id: "basic", title: "Basic information", fields: [
    ["product", "Product name*", "t"],
    ["supplier", "Supplier / company name*", "t"],
    ["contact_person", "Contact person", "t"],
    ["mobile", "Mobile number*", "tel"],
    ["city", "Village / city / district", "t"],
    ["state", "State", "s", ["Maharashtra", "Gujarat", "Karnataka", "Madhya Pradesh", "Punjab", "Uttar Pradesh", "Andhra Pradesh", "Telangana", "Tamil Nadu", "Other"]],
    ["factory_location", "Location of factory / warehouse", "t"]
  ]},
  { id: "raw", title: "Raw material", fields: [
    ["raw_source", "Where do they get raw vegetables?", "s", ["Direct farmers", "APMC", "Aggregator", "Own farm", "Mixed"]],
    ["raw_source_notes", "Raw material source details", "t"],
    ["raw_rate_kg", "Raw material rate", "n", "₹/kg"],
    ["raw_rate_mt", "Raw material rate", "n", "₹/MT"],
    ["raw_min_mt", "Minimum quantity available", "n", "MT"],
    ["raw_max_mt", "Maximum quantity available", "n", "MT"],
    ["raw_months", "Months available", "m", ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]],
    ["raw_supply_type", "Seasonal or year-round?", "s", ["Seasonal", "Year-round"]],
    ["raw_continuous", "Can they supply continuously?", "yn"]
  ]},
  { id: "processing", title: "Processing", fields: [
    ["own_factory", "Own factory?", "yn"],
    ["freezing_type", "Freezing type", "s", ["IQF", "Block frozen", "Both"]],
    ["proc_charge", "Processing charge", "n", "₹/kg"],
    ["sorting_charge", "Sorting and grading charge", "n", "₹/kg"],
    ["washing_charge", "Washing and cleaning charge", "n", "₹/kg"],
    ["freezing_charge", "Freezing charge", "n", "₹/kg"],
    ["yield_pct", "Raw-to-finished yield", "n", "%"],
    ["proc_daily_mt", "Daily production capacity", "n", "MT"],
    ["proc_monthly_mt", "Monthly production capacity", "n", "MT"]
  ]},
  { id: "rate", title: "Finished product rate", fields: [
    ["price_kg", "Finished product price", "n", "₹/kg"],
    ["price_mt", "Finished product price", "n", "₹/MT"],
    ["price_basis", "Price basis", "s", ["Ex-factory", "Delivered"]],
    ["incl_processing", "Rate includes processing?", "yn"],
    ["incl_packaging", "Rate includes packaging?", "yn"],
    ["incl_gst", "Rate includes GST?", "yn"],
    ["incl_cold_storage", "Cold storage included?", "yn"],
    ["rate_validity", "How long is the rate valid?", "t"]
  ]},
  { id: "packaging", title: "Packaging and private label", fields: [
    ["pack_sizes", "Available pack sizes", "m", ["1 kg", "2.5 kg", "5 kg", "10 kg", "Bulk"]],
    ["pack_sizes_other", "Other pack sizes", "t"],
    ["bulk_packing", "Bulk packaging available?", "yn"],
    ["own_brand", "Own brand packaging possible?", "yn"],
    ["private_label", "Baliraja Farm Fresh private label possible?", "yn"],
    ["print_charges", "Printing and design charges", "t"],
    ["min_pack_order", "Minimum packaging order", "t"],
    ["pack_lead_days", "Packaging lead time", "n", "days"]
  ]},
  { id: "logistics", title: "Logistics and stuffing", fields: [
    ["cold_storage_location", "Cold storage location", "t"],
    ["distance_km", "Factory to stuffing point", "n", "km"],
    ["transport_mt", "Transport charge", "n", "₹/MT"],
    ["loading_charges", "Labour / loading charges", "t"],
    ["stuffing_factory", "Stuffing at factory?", "yn"],
    ["stuffing_cold", "Stuffing at cold storage?", "yn"],
    ["reefer", "Can they arrange a reefer container?", "yn"],
    ["mixed_veg", "Mixed vegetables in one container?", "yn"],
    ["spice_combo", "Spices + frozen veg in one load? (needs separate shipping approval)", "yn"]
  ]},
  { id: "availability", title: "Availability", fields: [
    ["ready_stock_mt", "Ready stock now", "n", "MT"],
    ["extra_stock_mt", "Additional stock producible", "n", "MT"],
    ["daily_prod_mt", "Daily production", "n", "MT"],
    ["monthly_prod_mt", "Monthly production", "n", "MT"],
    ["lead_days", "Lead time for a new order", "n", "days"],
    ["supply_3m", "Supply for the next 3 months?", "yn"],
    ["supply_6m", "Supply for the next 6 months?", "yn"],
    ["offseason", "Off-season availability?", "yn"]
  ]},
  { id: "quality", title: "Quality and documents", fields: [
    ["spec_available", "Product specification available?", "yn"],
    ["coa", "COA available?", "yn"],
    ["fssai", "FSSAI licence?", "yn"],
    ["fssai_no", "FSSAI licence number", "t"],
    ["factory_details", "Factory details", "ta"],
    ["traceability", "Batch traceability?", "yn"],
    ["shelf_life", "Shelf life", "t"],
    ["storage_temp", "Storage temperature", "t"],
    ["sample_possible", "Sample or inspection possible?", "yn"]
  ]},
  { id: "commercial", title: "Final commercial information", fields: [
    ["best_price", "Best negotiated price", "t"],
    ["moq", "Minimum order quantity", "t"],
    ["payment_terms", "Payment terms", "t"],
    ["advance", "Advance required", "t"],
    ["credit", "Credit available", "t"],
    ["quotation_received", "Supplier's quotation received?", "yn"],
    ["photos_received", "Supplier's photographs received?", "yn"],
    ["notes", "Other notes", "ta"],
    ["employee_name", "Name of employee*", "t"],
    ["entry_date", "Date*", "d"],
    ["signed", "I confirm these details were collected from the supplier*", "sign"]
  ]}
]);
