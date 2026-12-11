// Delivery terms and zones. Each claim carries a `confirmed` flag: templates
// render the `text` only when confirmed and the neutral `fallback` otherwise,
// and the build prints a warning for anything still unconfirmed.
//
// Terms below marked confirmed were supplied by the owner on 2026-09-21.
// Delivery zones and ZIP lists: proposed 2026-12-11 (see zones below).

const EAST = "(512) 614-4949";
const LAKE = "(512) 300-0065";

export default {
  reviewedOn: "2026-09-21",

  terms: {
    hours: {
      text: "Mon–Sat 10am–9pm. Closed Sunday and TABC holidays.",
      confirmed: true,
    },
    fee: {
      text: "Shown at checkout. Typically $5, and we often run $0-delivery promotions.",
      fallback: "Delivery fee shown at checkout.",
      confirmed: true,
    },
    timing: {
      text: "Order any time. Deliveries go out during store hours, from 30 minutes after opening until 30 minutes before closing, Monday through Saturday.",
      fallback: "Orders are delivered during store hours, Monday through Saturday.",
      confirmed: true,
    },
    gifts: {
      text: "Yes! Add delivery instructions at checkout and we'll bring the order to your recipient. The recipient must be 21 or older and show valid ID when accepting the delivery.",
      fallback: `Call either store to arrange a gift delivery: East Austin ${EAST} or Lakeway ${LAKE}.`,
      confirmed: true,
    },
    returns: {
      text: "Not permitted. Under TABC law, alcohol can't be returned once sold, so please check your order at handoff.",
      fallback: `Call the store you ordered from about your order: East Austin ${EAST} or Lakeway ${LAKE}.`,
      confirmed: true,
    },
    specialOrders: {
      text: "We often bring in new or exclusive products for our customers. Give us a call and we'll see what we can work out.",
      fallback: "Call or email either store about special orders.",
      confirmed: true,
    },
    largeOrders: {
      threshold: 300,
      text: "Orders over $300 require the physical payment card to be present at the time of delivery.",
      confirmed: true,
    },
    // Legal requirement, not a business choice. Always rendered.
    idPolicy: {
      text: "The person receiving the order must be 21 or older and present a valid government-issued photo ID at handoff. If no one of age is available to accept the order, it returns to the store.",
      confirmed: true,
    },
  },

  // The direct-vs-apps comparison, shown with the marketplace badges.
  directAdvantage: "Ordering directly from us is usually at least 5% cheaper than the apps, and it arrives faster with fewer issues because our own team packs and delivers it.",

  // Neighborhood delivery pages, linked from the delivery page and store pages.
  areaPages: [
    { storeId: "east-austin", name: "East Austin, Mueller and Cherrywood", url: "/guides/liquor-delivery-east-austin-mueller.html" },
    { storeId: "east-austin", name: "Downtown and Central Austin", url: "/guides/liquor-delivery-downtown-austin.html" },
    { storeId: "lakeway", name: "Lakeway, Bee Cave and Hudson Bend", url: "/guides/liquor-delivery-lakeway-bee-cave.html" },
    { storeId: "lakeway", name: "Steiner Ranch", url: "/guides/liquor-delivery-steiner-ranch.html" },
  ],

  // Shown wherever a zone claim is unconfirmed.
  zoneFallback: `Call East Austin ${EAST} or Lakeway ${LAKE} to confirm delivery to your address.`,

  // ZIP lists proposed 2026-12-11 from the owner's rule: a store delivers to a
  // ZIP when the round trip is about 30 minutes or less, borderline ZIPs are
  // included, and Lakeway never crosses Lake Travis (no Lago Vista, Jonestown,
  // Point Venture or Spicewood). Drive times are estimates, not measured.
  // A ZIP belongs to one store only; the checker stops at the first match.
  zones: [
    {
      storeId: "east-austin",
      label: "East, Central, and South-Central Austin, Downtown, and Mueller",
      sentence: "East, Central, and South-Central Austin, Downtown, and Mueller",
      neighborhoods: [
        "East Austin", "Central Austin", "Downtown", "Mueller", "Cherrywood",
        "Windsor Park", "French Place", "Hyde Park", "Clarksville", "Tarrytown",
        "Travis Heights", "Bouldin", "Zilker", "Holly", "Montopolis", "Crestview",
        "Allandale", "Brentwood", "West Campus", "Rosedale", "Westlake",
      ],
      zips: [
        "78701", "78702", "78703", "78704", "78705", "78712", "78721", "78722",
        "78723", "78741", "78751", "78752", "78756",
        // Borderline (about 15 to 18 minutes each way), included per owner.
        "78719", "78724", "78725", "78731", "78744", "78745", "78746", "78753",
        "78754", "78757", "78758",
      ],
      zipNames: {
        78701: "Downtown", 78702: "East Austin", 78703: "Clarksville and Tarrytown",
        78704: "South Austin, Zilker and Travis Heights", 78705: "West Campus and North University",
        78712: "UT campus", 78719: "Airport area", 78721: "MLK and Johnny Morris",
        78722: "Cherrywood and French Place", 78723: "Mueller and Windsor Park",
        78724: "Northeast Austin", 78725: "Hornsby Bend", 78731: "Northwest Hills",
        78741: "Riverside and Montopolis", 78744: "Southeast Austin", 78745: "South Austin",
        78746: "Westlake and Rollingwood", 78751: "Hyde Park", 78752: "St. Johns",
        78753: "North Lamar and Rundberg", 78754: "Northeast Austin and Dessau",
        78756: "Brentwood and Rosedale", 78757: "Crestview and Allandale", 78758: "North Burnet",
      },
      confirmed: true,
    },
    {
      storeId: "lakeway",
      label: "Lakeway, Bee Cave, Steiner Ranch, Hudson Bend, and the south shore of Lake Travis",
      sentence: "Lakeway, Bee Cave, Steiner Ranch, Hudson Bend, and the south shore of Lake Travis",
      neighborhoods: [
        "Lakeway", "Bee Cave", "Steiner Ranch", "Hudson Bend", "Rough Hollow",
        "Apache Shores", "Spanish Oaks", "Falconhead", "Four Points", "River Place",
        "Davenport", "Lost Creek", "Barton Creek", "Lake Travis",
      ],
      zips: [
        "78734", "78738", "78732",
        // Borderline (about 15 to 18 minutes each way), included per owner.
        "78726", "78730", "78733", "78735", "78736",
      ],
      zipNames: {
        78726: "Four Points", 78730: "River Place and Lake Austin", 78732: "Steiner Ranch",
        78733: "Davenport and Rob Roy", 78734: "Lakeway, Hudson Bend and Apache Shores",
        78735: "Barton Creek and Lost Creek", 78736: "Southwest Oak Hill",
        78738: "Bee Cave, Spanish Oaks and Falconhead",
      },
      confirmed: true,
    },
  ],
};
