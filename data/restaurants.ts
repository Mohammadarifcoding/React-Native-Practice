import Restaurant, { Review } from "@/types/restaurant";

export const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Spice Garden",
    slug: "spice-garden",
    cover_image_url:
      "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
    rating: 4.6,
    distance: "1.2 km",
    cuisines: [
      { id: "1", name: "Indian" },
      { id: "2", name: "Asian" },
    ],
    opens_at: "10:00 AM",
    closes_at: "11:00 PM",
    address: "House 12, Road 5, Dhanmondi, Dhaka",
  },
  {
    id: 2,
    name: "Ocean Grill",
    slug: "ocean-grill",
    cover_image_url:
      "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
    rating: 4.8,
    distance: "2.5 km",
    cuisines: [
      { name: "Seafood", id: "1" },
      { id: "3", name: "Continental" },
    ],
    opens_at: "12:00 PM",
    closes_at: "10:00 PM",
    address: "Gulshan Avenue, Dhaka",
  },
];

export const SingleRestaurantData: Restaurant = {
  id: "ecfdb5f4-a381-4847-ba11-525b3934c962",
  name: "Spice Garden",
  slug: "spice-garden",
  rating: "4.0",
  lowest_price: 400,
  highest_price: 800,
  address: "House 42, Road 12, Dhanmondi, Dhaka 1209",
  location_area: "Dhanmondi",
  city: "Dhaka",
  distance: "5.00",
  capacity_min: 50,
  capacity_max: 80,
  phone_number: "+8801712345678",
  description:
    "Experience authentic Indian and Bangla cuisine in a modern, elegant setting.",
  google_maps_embed_url:
    "https://www.google.com/maps/embed?pb=!1m27!1m12!1m3!1d943.8129210514732!2d90.38898509972904!3d23.86955592133251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m12!3e6!4m4!1s0x3755c419e3c3df7f%3A0xd3d812c114b66da0!3m2!1d23.8695356!2d90.38982759999999!4m5!1s0x3755c419e3c3df7f%3A0xd3d812c114b66da0!2s18%2C%202nd%20Floor%2C%20Quantum%20Properties%20Ltd.%20Quantum%20Mostafa%20Tower%2C%20Towers%20Gausul%20Azam%20Ave%2C%20Dhaka%201230!3m2!1d23.8695356!2d90.38982759999999!5e0!3m2!1sen!2sbd!4v1762459049992!5m2!1sen!2sbd",
  cover_image_url:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  menu_images: [
    "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwFHLBTPPUNCMo-OnZySKWlWOWdrBHQuLYZYYY75f6YW-c_eBJM-gt2899sS-abBrCc2xsVRGS7xsXwH6oPNFYnlvWU_7XoraK27iZtgPy2VSUuaLcZfhhCchGv0ZnRJP6QWFrzBA=s1360-w1360-h1020",
    "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwFHLBTPPUNCMo-OnZySKWlWOWdrBHQuLYZYYY75f6YW-c_eBJM-gt2899sS-abBrCc2xsVRGS7xsXwH6oPNFYnlvWU_7XoraK27iZtgPy2VSUuaLcZfhhCchGv0ZnRJP6QWFrzBA=s1360-w1360-h1020",
  ],
  gallery_images: [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ0EqHI6h5QgFTXGG_1i2FADG1xulRbVtecA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ0EqHI6h5QgFTXGG_1i2FADG1xulRbVtecA&s",
  ],
  is_featured: true,
  created_at: "2025-10-24T12:11:56.361736+00:00",
  updated_at: "2025-10-24T12:11:56.361736+00:00",
  cuisines: [
    {
      id: "9d8c9b9c-678f-47fd-b96a-cfe2f9cf540d",
      name: "Bengali",
      slug: "bengali",
    },
    {
      id: "a92b0f1f-4e6f-4cbb-a519-93187be84906",
      name: "Indian",
      slug: "indian",
    },
  ],
  amenities: [
    {
      id: "2111088e-23f6-48c1-a613-99b6c69fda13",
      name: "WiFi",
      slug: "wifi",
      icon_url: "",
    },
    {
      id: "5cfddc61-3af8-40cf-b778-7bbdb0a36277",
      name: "Parking",
      slug: "parking",
      icon_url: "",
    },
  ],
  opening_hour: {
    day: "Tue",
    opens_at: "11:00 AM",
    closes_at: "10:00 PM",
    is_closed: false,
  },
  opening_hours: [
    {
      day: "Mon",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
    {
      day: "Tue",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
    {
      day: "Wed",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
    {
      day: "Thu",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
    {
      day: "Fri",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
    {
      day: "Sat",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
    {
      day: "Sun",
      opens_at: "11:00 AM",
      closes_at: "10:00 PM",
      is_closed: false,
    },
  ],
  capacity_range: "50-80 guests",
  rating_count: 0,
};
export const sampleReviews: Review[] = [
  {
    id: "r1",
    username: "Arif Ahmed",
    description:
      "Food quality was amazing! Loved the ambiance and service. Highly recommended.",
    rating: 5,
    created_at: "2025-01-20T10:15:00Z",
    user: {
      id: "u1",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
  },

  {
    id: "r2",
    username: "Sara Islam",
    description:
      "Good place but waiting time was too long. Needs improvement on service speed.",
    rating: 3,
    created_at: "2025-01-18T14:45:00Z",
    user: {
      id: "u2",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
  },

  {
    id: "r3",
    username: "Imran Hossain",
    description:
      "Average taste. Price feels slightly high compared to quality.",
    rating: 2,
    created_at: "2025-01-15T08:30:00Z",
    user: {
      id: "u3",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    },
  },

  {
    id: "r4",
    username: "Nusrat Jahan",
    description:
      "Loved the desserts! Staff behavior was super friendly and cooperative.",
    rating: 4,
    created_at: "2025-01-10T19:20:00Z",
    user: {
      id: "u4",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    },
  },

  {
    id: "r5",
    username: "Mahin Arman",
    description:
      "Not worth the hype. Items were unavailable and environment was noisy.",
    rating: 1,
    created_at: "2024-12-30T16:10:00Z",
    user: {
      id: "u5",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    },
  },
];
