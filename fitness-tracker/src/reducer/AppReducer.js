export const initialState = {
  activities: [],
  loading: true,
  error: null,
};

export const AppReducer = (state, action) => {
  switch (action.type) {
    case "SET_ACTIVITIES":
      return { ...state, activities: action.payload, loading: false, error: null };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};