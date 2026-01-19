import { ApiService } from "@/lib/useApi";
import { CustomResponse } from "@/types/api";
import Restaurant from "@/types/restaurant";

export const fetchRestaurants = async (
  endpoint: string
): Promise<Restaurant[]> => {
  try {
    const res = await ApiService.get<CustomResponse>(
      `/restaurants/${endpoint}`
    );
    return res.data.payload.restaurants as Restaurant[];
  } catch (error) {
    console.log("Error fetching restaurants:", error);
    return [];
  }
};

export const fetchRestaurantDetails = async (
  slug: string
): Promise<Restaurant | null> => {
  try {
    const res = await ApiService.get<CustomResponse>(`/restaurants/${slug}`);
    return res.data.payload.restaurant as Restaurant;
  } catch (error) {
    console.error("Error fetching restaurant details:", error);
    return null;
  }
};

export const fetchReviews = async (slug: string) => {
  try {
    const res = await ApiService.get<CustomResponse>(
      `/restaurants/${slug}/reviews`
    );
    console.log(res);
    if (res.status === 200 && res.data.payload.reviews.length > 0) {
      return res.data.payload.reviews;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
};
export const postReviews = async (
  slug: string,
  values: Record<string, any>
) => {
  try {
    const res = await ApiService.post<CustomResponse>(
      `/restaurants/${slug}/reviews`,
      values
    );
    console.log(res);
    if (res.status === 201 && res.data.payload.reviews.length > 0) {
      return res.data.payload.reviews;
    } else {
      return [];
    }
  } catch (error: any) {
    console.error("Error fetching reviews:", error);
    return [];
  }
};
