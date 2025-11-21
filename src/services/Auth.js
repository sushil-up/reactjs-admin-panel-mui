import axios from "axios";

const Authsrevices = {
  userLogin: ({ email, password }) =>
    axios.post(
      "https://method-platform-api-tysxn.ondigitalocean.app/api/users/login",
      { email, password }
    ),
  getToken: () =>
    axios.get(
      "https://method-platform-api-tysxn.ondigitalocean.app/api/users/auth",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("refreshToken")}`,
        },
      }
    ),
};

export default Authsrevices;
