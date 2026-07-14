import { useSelector, useDispatch } from "react-redux";
import { UserState } from "../redux/types";
import { setUserData } from "../redux/userSlice";
import axios from "axios";
import { ServerUrl } from "../App";

export const useAuth = () => {
  const dispatch = useDispatch();
  
  // Need to correctly type the root state if it's available, otherwise fallback to any for now
  // Assuming RootState has a 'user' property of type UserState
  const user = useSelector((state: any) => state.user.userData as UserState["userData"]);

  const logout = async () => {
    try {
      await axios.post(`${ServerUrl}/api/auth/logout`, {}, { withCredentials: true });
      localStorage.removeItem("token");
      dispatch(setUserData(null));
      // Optionally redirect here or handle in UI
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    logout,
  };
};
