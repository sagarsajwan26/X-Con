export const graphData: Array<{
  id: number;
  currentHeight?: string;
  previousHeight?: string;
}> = [
    {
      id: 1,
      currentHeight: "50px",
      previousHeight: "38px",
    },
    {
      id: 2,
      currentHeight: "101px",
      previousHeight: "67px",
    },
    {
      id: 3,
      currentHeight: "122px",
      previousHeight: "92px",
    },
    {
      id: 4,
      currentHeight: "85px",
      previousHeight: "44px",
    },
    {
      id: 5,
      currentHeight: "50px",
      previousHeight: "31px",
    },
    {
      id: 6,
      currentHeight: "106px",
      previousHeight: "80px",
    },
  ];

export const transition = { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] };
export const variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};
export const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
  visible: { opacity: 1, scale: 1, rotateY: 0 },
};

export const FAQData: {
  title: string;
  description: string;
}[] = [
    {
      title: "What is Xcon India?",
      description:
        "Xcon India is a premier global organization specializing in cybersecurity conferences, technical training, and executive workshops for security leaders. We provide a platform for elite technical exchange and strategic networking.",
    },
    {
      title: "Who should attend Xcon events?",
      description:
        "Our events are designed for CISOs, security researchers, technical leads, and any professional committed to advancing their security expertise. Whether you're interested in the strategic or technical track, we have curated content for your growth.",
    },
    {
      title: "Are the training labs hands-on?",
      description:
        "Yes, all Xcon technical training labs are intensive, hands-on sessions led by industry experts. We focus on real-world exploit scenarios, vulnerability research, and practical defense strategies.",
    },
    {
      title: "Can I return a product?",
      description:
        "Yes, you can return a product. We want you to be completely satisfied with your purchase, and if for any reason you are not, you can return it to us within 30 days of delivery. Please see our return policy for more details.",
    },
    {
      title: "Do you offer international shipping?",
      description:
        "Yes, we offer international shipping. We understand that our customers are located all over the world, and we want to make sure that we can reach them. We have a network of shipping partners that allow us to ship to almost any country in the world. Please see our shipping policy for more details.",
    },
    {
      title: "How can I track my order?",
      description:
        "Once your order has shipped, you will receive an email with tracking information. You can use this information to track your order and see when it will arrive. If you have any questions or concerns about your order, please don't hesitate to contact us.",
    },
  ];

// World Map data
export const WorldMapDotsData = [
  {
    start: {
      lat: 60.2008,
      lng: -149.4937,
    },
    end: {
      lat: -21.7975,
      lng: -60.8919,
    },
  },
  {
    start: { lat: 60.2008, lng: -149.4937 },
    end: { lat: 75.7975, lng: -42.8919 },
  },
  {
    start: { lat: -21.7975, lng: -60.8919 },
    end: { lat: 4.7223, lng: 16.1393 },
  },
  {
    start: {
      lat: 70.7975,
      lng: -42.8919,
    },
    end: {
      lat: 4.7223,
      lng: 16.1393,
    },
  },
  {
    start: {
      lat: 65.5074,
      lng: 100.1278,
    },
    end: {
      lat: 75.7975,
      lng: -42.8919,
    },
  },
  {
    start: {
      lat: 4.7223,
      lng: 16.1393,
    },
    end: {
      lat: 65.5074,
      lng: 100.1278,
    },
  },
  {
    start: {
      lat: 10.5074,
      lng: 95.1278,
    },
    end: {
      lat: 4.7223,
      lng: 16.1393,
    },
  },
];

export const WorldMapAvatarsData = [
  {
    lat: 60.2008,
    lng: -149.4937,
    url: "/assets/avatar/avatar1.png",
    size: 20,
  },
  {
    lat: -21.7975,
    lng: -60.8919,
    url: "/assets/avatar/avatar2.png",
    size: 26,
  },
  {
    lat: 75.7975,
    lng: -42.8919,
    url: "/assets/avatar/avatar3.png",
    size: 28,
  },
  {
    lat: 4.7223,
    lng: 16.1393,
    url: "/assets/avatar/avatar4.png",
    size: 30,
  },
  {
    lat: 65.5074,
    lng: 100.1278,
    url: "/assets/avatar/avatar5.png",
    size: 35,
  },
  {
    lat: 10.5074,
    lng: 95.1278,
    url: "/assets/avatar/avatar6.png",
    size: 19,
  },
];
