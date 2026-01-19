const interestsData = [
  {
    image: require("@/assets/images/onboarding/interests/music.png"),
    slug: "music",
  },
  {
    image: require("@/assets/images/onboarding/interests/corporate.png"),
    slug: "business",
  },
  {
    image: require("@/assets/images/onboarding/interests/art.png"),
    slug: "art",
  },
  {
    image: require("@/assets/images/onboarding/interests/food.png"),
    slug: "food",
  },
  {
    image: require("@/assets/images/onboarding/interests/sports.png"),
    slug: "sports",
  },
  {
    image: require("@/assets/images/onboarding/interests/drama.png"),
    slug: "drama",
  },
  {
    image: require("@/assets/images/onboarding/interests/cultural.png"),
    slug: "cultural",
  },
  {
    image: require("@/assets/images/onboarding/interests/tech.png"),
    slug: "tech",
  },
  {
    image: require("@/assets/images/onboarding/interests/comedy.png"),
    slug: "comedy",
  },
  {
    image: require("@/assets/images/onboarding/interests/fashion.png"),
    slug: "fashion",
  },
  {
    image: require("@/assets/images/onboarding/interests/religious.png"),
    slug: "religious",
  },
  {
    image: require("@/assets/images/onboarding/interests/charity.png"),
    slug: "charity",
  },
];

const getInterestImage = (slug: string) => {
  const found = interestsData.find((i) => i.slug === slug && i.slug !== "");
  return found?.image || require("@/assets/images/onboarding/interests/music.png"); // fallback
};

export { getInterestImage };
