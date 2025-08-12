import axios from "axios";

export const fetchCoffee = (sort) => async (dispatch) => {
  dispatch({ type: "FETCH_COFFEE_REQUEST" });
  try {
    const res = await axios.get(
      `https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-coffee${sort ? `?sort=${sort}` : ""}`
    );
    dispatch({ type: "FETCH_COFFEE_SUCCESS", payload: res.data.data });
  } catch (err) {
    dispatch({ type: "FETCH_COFFEE_FAILURE", payload: err.message });
  }
};
