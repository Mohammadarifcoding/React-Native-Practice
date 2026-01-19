import { ApiService } from "@/lib/useApi";
import { CustomResponse } from "@/types/api";
import { UserProfileResponse } from "@/types/user";
const { post } = ApiService;

export const updateUser = async (values: FormData) => {
  try {
    console.log(FormData);
    const response = await ApiService.put<UserProfileResponse>(
      "/user/me/profile/", values, { headers: { "Content-Type": "multipart/form-data" } }
    );
    // console.log(response);
    if (response.status === 200) {
      // alert("User updated successfully");
      const userData = response.data.payload;
      // console.log(userData);
      return userData;
    } else {
      console.warn("Failed to update user:", response);
    }
  } catch (error: any) {
    console.warn("Failed to update user:", error);
  }
};

export const fetchUserProfile = async () => {
  try {
    const response = await ApiService.get<UserProfileResponse>("/user/me/");
    if (response.data.success && response.data.payload) {
      return response.data.payload;
    } else {
      throw new Error("No User found");
    }
  } catch (err: any) {
    console.warn("Error fetching profile:", err);
  }
};


export const backendLogout = async () => {
  try {
    const res = await post<any>("/auth/logout");
    if (res.status === 200) {
      console.log("Backend Logout Successful");
    }
  } catch (error: any) {
    console.warn("Backend Logout failed");
  }
};

export const fetchAllInterests = async () => {
  try {
    const res = await ApiService.get<CustomResponse>("/user/interests/");
    // console.log(res?.data);
    if (res.status === 200) {
      return res.data.payload;
    }
  } catch (error: any) {
    console.warn("Failed to fetch interests:", error);
    return [];
  }
};
