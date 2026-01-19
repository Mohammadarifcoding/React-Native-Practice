import { User } from "./user";
export type Notification = {
  type: "comment" | "like" | "shared" | "saved";
  content: string;
  timestamp: string;
  user: User;
}
