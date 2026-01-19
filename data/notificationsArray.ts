import { Notification } from "@/types/notification";

// Helper function to create dates relative to now
const getRelativeDate = (daysAgo: number, hoursAgo: number = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  return date.toISOString();
};

export const dummyNotifications: Notification[] = [
  {
    type: "comment",
    content: "Just commented on your recent post about travel tips. Really enjoyed reading your insights and would love to hear more about your experience in Japan!",
    timestamp: getRelativeDate(0, 2), // 2 hours ago
    user: {
      id: "1",
      username: "travel_lover",
      phone: "+1234567890",
      avatar: "/assets/avatars/travel.jpg",
      first_name: "Sarah",
      last_name: "Johnson",
      email: "sarah.j@example.com"
    }
  },
  {
    type: "like",
    content: "Liked your photo of the mountain sunset. The colors are absolutely breathtaking!",
    timestamp: getRelativeDate(0, 5), // 5 hours ago
    user: {
      id: "2",
      username: "nature_photographer",
      phone: "+1234567891",
      avatar: "/assets/avatars/nature.jpg",
      first_name: "Mike",
      last_name: "Chen",
      email: "mike.chen@example.com"
    }
  },
  {
    type: "shared",
    content: "Shared your recipe video with their cooking group. Your chocolate cake recipe looks amazing!",
    timestamp: getRelativeDate(1), // 1 day ago
    user: {
      id: "3",
      username: "foodie_extraordinaire",
      phone: "+1234567892",
      avatar: "/assets/avatars/foodie.jpg",
      first_name: "Emma",
      last_name: "Rodriguez",
      email: "emma.r@example.com"
    }
  },
  {
    type: "saved",
    content: "Saved your workout routine to their favorites. Great exercise plan!",
    timestamp: getRelativeDate(2), // 2 days ago
    user: {
      id: "4",
      username: "fitness_guru",
      phone: "+1234567893",
      avatar: "/assets/avatars/fitness.jpg",
      first_name: "Alex",
      last_name: "Thompson",
      email: "alex.t@example.com"
    }
  },
  {
    type: "comment",
    content: "Left a comment on your tech review: 'This is exactly what I was looking for! Thanks for the detailed analysis.'",
    timestamp: getRelativeDate(3), // 3 days ago
    user: {
      id: "5",
      username: "tech_enthusiast",
      phone: "+1234567894",
      avatar: "/assets/avatars/tech.jpg",
      first_name: "David",
      last_name: "Kim",
      email: "david.kim@example.com"
    }
  },
  {
    type: "like",
    content: "Liked your recent artwork. The use of colors is incredible!",
    timestamp: getRelativeDate(7), // 1 week ago
    user: {
      id: "6",
      username: "art_lover",
      phone: "+1234567895",
      avatar: "/assets/avatars/art.jpg",
      first_name: "Lisa",
      last_name: "Wang",
      email: "lisa.wang@example.com"
    }
  }
];
