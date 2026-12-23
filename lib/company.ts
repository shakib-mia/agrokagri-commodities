export const site = {
  name: "AgroKagri Commodities",
  url: "https://www.agrokagri.com",
  tagline: "We Care Farmer to Forum!",
  registered: "1567, O.R. Nizam Road R/A, Chittagong, Bangladesh",
  office: "2/A, Sanmar RL Parkview, 25/35 Zakir Hossain Road, South Khulshi, Chittagong 4000, Bangladesh",
  email: "info@agrokagri.com",
  phones: [
    { label: "+88 031 2853561", href: "tel:+880312853561" },
    { label: "+88 031 2853562", href: "tel:+880312853562" },
    { label: "01816437362 (mobile)", href: "tel:+8801816437362" },
  ],
  facebook: "https://www.facebook.com/agrokagri",
} as const;

export const nav = [
  { label: "About us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Markets", href: "/markets" },
  { label: "Quality assurance", href: "/quality-assurance" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const commitments = [
  { title: "Consistent Purity", text: "Careful sourcing and handling are intended to protect the identity and cleanliness of every commodity." },
  { title: "Quality-Led Sourcing", text: "Supplier selection is guided by the grade, specification and end use agreed with each buyer." },
  { title: "Controlled Handling", text: "Clean, organised handling supports hygiene and reduces avoidable damage from dispatch to delivery." },
  { title: "Fit-for-Destination Packing", text: "Packing is planned around the commodity, volume and transport route required for your shipment." },
  { title: "Commercially Balanced Offers", text: "Our quotations are designed to match quantity, specification and delivery needs, not a one-size-fits-all price." },
  { title: "Reliable Shipment Planning", text: "Agreed timelines and buyer communication are central to each trade requirement." },
] as const;

export const ceo = {
  name: "Abdul Hamid",
  role: "Chief Executive Officer",
  quote: "Backed by world's most advanced management information system, we are fully capable to meet the specific requirements of the buyers.",
} as const;

export const recognition = "HSBC Export Excellence Awards, HSBC Commercial Banking";
