import { ApiService } from "@/lib/useApi";
import { CustomResponse } from "@/types/api";

const { get, post } = ApiService;

export const fetchEvents = async (
  endpoint: string,
  params?: Record<string, any>,
  customQueryBuilder?: (params: Record<string, any>) => string
) => {
  try {
    const queryString = params
      ? customQueryBuilder
        ? customQueryBuilder(params)
        : new URLSearchParams(params).toString()
      : "";

    const url = queryString
      ? `/events/${endpoint}?${queryString}`
      : `/events/${endpoint}`;
    console.log("url", url);
    const res = await get<CustomResponse>(url);
    console.log(res.data.message);
    if (res.status === 200) {
      return res.data.payload;
    }
  } catch (error: any) {
    console.log("Error message", error.message);
  }
};

export const fetchEventDetails = async (slug: string) => {
  try {
    const res = await get<CustomResponse>(`/events/${slug}`);
    // console.log(res)
    if (res.status === 200) {
      return res.data.payload;
    }
  } catch (error: any) {
    console.log("Error message:", error.message);
  }
};

export const buildQueryString = (
  filters: Record<string, string | number | boolean>
) => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value === null || value === undefined || value === "") return;

    // Special case: ticketType → is_free
    if (key === "ticketType") {
      params.append("is_free", value === "Free" ? "true" : "false");
      return;
    }

    // Normalize category
    if (key === "category") {
      value = value.toString().toLowerCase();
    }

    // Skip priceRange entirely
    if (key === "priceRange") return;

    params.append(key, value.toString());
  });

  return params.toString();
};

export const fetchComments = async (eventId: string) => {
  try {
    const res = await get<CustomResponse>(`/events/${eventId}/comments`);
    // console.log(res);
    if (res.status === 200) {
      return res.data.payload;
    }
  } catch (error: any) {
    console.log("Error message", error.message);
  }
};

export const postComments = async (eventId: string, comment: string) => {
  try {
    const res = await post<CustomResponse>(`/events/${eventId}/comments`, {
      content: comment,
    });
    // console.log(res);
    if (res.status === 201) {
      return res;
    }
  } catch (error: any) {
    console.log("Error message", error.message);
  }
};

export const createConversation = async (org_id: string, eve_id: string) => {
  try {
    const res = await post<CustomResponse>("/comment/conversations", {
      organizer_id: org_id,
      event_id: eve_id,
    });
    // console.log(res)
    return res.data.payload.id;
  } catch (e) {
    console.warn(e);
  }
};
