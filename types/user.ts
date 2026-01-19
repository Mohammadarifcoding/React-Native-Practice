export type Interest = {
  id: string;
  name: string;
  slug: string;
  image: any;
}


export interface User {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  avatar: string;
}

export interface Profile {
  photo_url: string | null;
  age: number | null;
  employment_status: string;
  gender: string;
  city: string;
  bio: string;
  interests_json: any[];
  interests_list: Interest[];
  location_lat: number | null;
  location_lng: number | null;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserProfileResponse {
  success: boolean;
  message: string;
  payload: {
    user: User;
    profile: Profile;
  };
}

export interface UserProfileData {
  user: User;
  profile: Profile;
}
