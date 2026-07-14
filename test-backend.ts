import axios from "axios";

(async () => {
  try {
    const res = await axios.post("http://localhost:8000/api/auth/googlesignup", {
      name: "Test User",
      email: "test@example.com"
    });
    console.log("Backend Success:", res.data);
  } catch (error: any) {
    console.error("Backend Error Code:", error.code);
    console.error("Backend Error Message:", error.message);
    console.error("Backend Error Response:", error.response?.data);
  }
})();
