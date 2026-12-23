export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "write-a-clear-commodity-enquiry",
    title: "How to write a clear agricultural commodity enquiry",
    excerpt: "A well-defined product brief helps buyers and suppliers align on the details that shape a useful quotation.",
    category: "Buyer guide",
    readingTime: "4 min read",
    image: "products/fresh-vegetables",
    imageAlt: "Fresh mixed vegetables",
    sections: [
      {
        heading: "Start with the exact product",
        paragraphs: [
          "Name the commodity as specifically as you can. For fresh produce, that may include variety, size range, maturity or presentation. For processed or dried goods, identify the form and any grade or quality standard your business uses.",
          "If your specification is still being developed, say what is confirmed and what is flexible. This makes it easier to discuss suitable options without assuming requirements you have not set.",
        ],
      },
      {
        heading: "Describe the volume and schedule",
        paragraphs: [
          "State the quantity you are considering and the unit of measure. If you expect repeat orders, share an estimated frequency or seasonal plan as well as the first shipment volume.",
          "Include your target shipment window. Timing can influence sourcing and transport planning, especially when working with seasonal agricultural products.",
        ],
      },
      {
        heading: "Include destination and packing needs",
        paragraphs: [
          "Provide the destination country and preferred port, along with any known labelling, packaging or pallet requirements. Mention the delivery term you would like to discuss, if you have one.",
          "A concise brief with product, specification, volume, destination and timing gives both sides a practical starting point. For requirements that depend on local rules, confirm the applicable import guidance with the relevant authorities or your customs adviser.",
        ],
      },
    ],
  },
  {
    slug: "fresh-produce-handling-before-shipment",
    title: "Fresh produce handling: what to consider before shipment",
    excerpt: "From careful sorting to suitable packaging, a few planning questions can help protect produce quality in transit.",
    category: "Supply chain",
    readingTime: "5 min read",
    image: "hero",
    imageAlt: "Agricultural fields in Comilla, Bangladesh",
    sections: [
      {
        heading: "Plan around the commodity",
        paragraphs: [
          "Fresh produce does not have a single handling formula. Products differ in sensitivity to temperature, moisture, pressure and handling time, so decisions should be made for the specific crop and its intended market.",
          "Before confirming an order, align on the product condition expected at dispatch, the acceptable size or grade range, and any inspection points that matter to the buyer.",
        ],
      },
      {
        heading: "Treat packing as part of the journey",
        paragraphs: [
          "Packaging should suit the product as well as the route. Buyers and suppliers can discuss ventilation, cushioning, container arrangement, labelling and pack size together rather than treating packing as a final detail.",
          "Where temperature management or special handling is needed, confirm the requirements for the commodity and the transport plan with the parties responsible for the shipment.",
        ],
      },
      {
        heading: "Agree on checks and communication",
        paragraphs: [
          "A shared checklist can cover product identity, quantity, packing, marks and the documents requested for the destination. Agreeing who checks each item—and when—helps reduce avoidable confusion.",
          "Requirements vary by destination and product. Confirm current import rules, certificates and inspection requirements with the appropriate authorities and logistics partners before shipping.",
        ],
      },
    ],
  },
  {
    slug: "import-order-checklist-for-buyers",
    title: "A practical checklist before confirming an import order",
    excerpt: "Use these questions to clarify specifications, commercial terms and shipment expectations before a purchase is finalised.",
    category: "Trade basics",
    readingTime: "4 min read",
    image: "products/fresh-potato",
    imageAlt: "Raw brown potatoes",
    sections: [
      {
        heading: "Confirm the product specification",
        paragraphs: [
          "Make sure the product name, grade, size, origin and acceptable tolerances are documented in terms both parties understand. If samples or reference photos are part of the approval process, agree how they will be used.",
          "Record any inspection method or quality documents you require, and confirm whether they can be provided for the product and route in question.",
        ],
      },
      {
        heading: "Review packing and shipment details",
        paragraphs: [
          "Confirm pack size, packaging material, labelling language and any destination-specific marks. Then align on quantity, shipment window, destination port and the delivery terms being quoted.",
          "For containerised shipments, buyers and logistics partners should confirm loading plans, handling needs and who is responsible for each step.",
        ],
      },
      {
        heading: "Check documents and responsibilities",
        paragraphs: [
          "List the documents needed for your market and agree who will prepare, review and share them. Official import requirements can change, so verify them with the relevant authority or a qualified customs professional before placing the order.",
          "Finally, make sure the quotation, payment terms, timeline and agreed specification are consistent across the purchase documents. Clear records help both parties resolve questions quickly if plans change.",
        ],
      },
    ],
  },
];
