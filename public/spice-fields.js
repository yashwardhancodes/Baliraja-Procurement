/* Baliraja Farm Fresh — Spice supplier information sheet.
   Same format as fields.js: [id, label, type, extra]
   type: t=text, tel=phone, n=number (extra = unit), yn=Yes/No, s=select (extra = options),
         m=multi-choice (extra = options), ta=long text, d=date, sign=confirmation tick
   A label ending in * is required.
   product, supplier, mobile, state, employee_name, entry_date keep the same ids as the
   vegetable form so the server can index and search both the same way. */
(function (sections) {
  if (typeof module !== "undefined" && module.exports) module.exports = sections;
  else window.SPICE_SECTIONS = sections;
})([
  { id: "basic", title: "Product details", fields: [
    ["product", "Spice name*", "t"],
    ["spice_form", "Whole / powder / crushed", "m", ["Whole", "Powder", "Crushed"]],
    ["origin", "Origin", "t"],
    ["supplier", "Supplier / company name*", "t"],
    ["contact_person", "Contact person", "t"],
    ["mobile", "Contact number*", "tel"],
    ["supplier_location", "Supplier location (village / city / district)", "t"],
    ["state", "State", "s", ["Maharashtra", "Gujarat", "Karnataka", "Kerala", "Madhya Pradesh", "Rajasthan", "Andhra Pradesh", "Telangana", "Tamil Nadu", "Uttar Pradesh", "Other"]]
  ]},
  { id: "raw", title: "Raw material", fields: [
    ["farmgate_kg", "Farm-gate price", "n", "₹/kg"],
    ["mandi_kg", "Mandi price", "n", "₹/kg"],
    ["stock_mt", "Current stock", "n", "MT"],
    ["monthly_mt", "Monthly availability", "n", "MT"],
    ["harvest_months", "Harvesting season", "m", ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]],
    ["variety", "Origin and variety", "t"]
  ]},
  { id: "quality", title: "Quality", fields: [
    ["moisture_pct", "Moisture", "n", "%"],
    ["purity_pct", "Purity", "n", "%"],
    ["foreign_matter_pct", "Foreign matter", "n", "%"],
    ["grade", "Size / grade", "t"],
    ["colour", "Colour", "t"],
    ["aroma", "Aroma", "t"],
    ["admixture", "Admixture", "t"],
    ["aflatoxin", "Aflatoxin results, where relevant", "t"],
    ["pesticide", "Pesticide residue results", "t"],
    ["micro", "Microbiological results, where relevant", "t"]
  ]},
  { id: "processing", title: "Processing", fields: [
    ["cleaning_kg", "Cleaning charge", "n", "₹/kg"],
    ["sorting_kg", "Sorting and grading charge", "n", "₹/kg"],
    ["grinding_kg", "Grinding charge", "n", "₹/kg"],
    ["steril_kg", "Sterilisation charge, if applicable", "n", "₹/kg"],
    ["loss_pct", "Processing loss", "n", "%"],
    ["yield_pct", "Finished product yield", "n", "%"]
  ]},
  { id: "finished", title: "Finished product", fields: [
    ["whole_price_kg", "Whole spice price", "n", "₹/kg"],
    ["powder_price_kg", "Powder price", "n", "₹/kg"],
    ["exfactory_kg", "Ex-factory price", "n", "₹/kg"],
    ["delivered_kg", "Delivered price", "n", "₹/kg"],
    ["moq", "MOQ", "t"]
  ]},
  { id: "packaging", title: "Packaging and private label", fields: [
    ["bag_sizes", "Available bag sizes", "m", ["1 kg", "5 kg", "25 kg", "50 kg"]],
    ["bag_sizes_other", "Other bag sizes", "t"],
    ["bulk_bags", "25 kg / 50 kg bulk bags?", "yn"],
    ["retail_packs", "1 kg / 5 kg retail packs?", "yn"],
    ["private_label", "Private label possible?", "yn"],
    ["print_cost", "Printing cost", "t"],
    ["min_pack_order", "Minimum packaging order", "t"],
    ["pack_material", "Packaging material", "t"]
  ]},
  { id: "logistics", title: "Logistics and shipment", fields: [
    ["warehouse_location", "Warehouse location", "t"],
    ["stuffing_location", "Stuffing location", "t"],
    ["transport_charge", "Transport charges", "t"],
    ["loading_labour", "Loading labour", "t"],
    ["container_capacity", "Container capacity estimate", "t"],
    ["mixed_spice", "Mixed spice loading possible?", "yn"],
    ["cargo_compat", "Mixed spice and other cargo compatibility confirmed?", "yn"],
    ["dispatch_lead", "Ready stock and dispatch lead time", "t"]
  ]},
  { id: "documents", title: "Documents", fields: [
    ["gst", "GST details?", "yn"],
    ["gstin", "GSTIN", "t"],
    ["fssai", "FSSAI licence, where applicable?", "yn"],
    ["fssai_no", "FSSAI licence number", "t"],
    ["spec_available", "Product specification?", "yn"],
    ["coa", "COA?", "yn"],
    ["nabl", "NABL laboratory reports, where applicable?", "yn"],
    ["phyto", "Phytosanitary / fumigation requirements, where applicable?", "yn"],
    ["traceability", "Traceability documents?", "yn"],
    ["notes", "Other notes", "ta"],
    ["employee_name", "Name of employee*", "t"],
    ["entry_date", "Date*", "d"],
    ["signed", "I confirm these details were collected from the supplier*", "sign"]
  ]}
]);
