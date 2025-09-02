import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT } from "./actionTypes";

const initialState = {
  loading: false,
  isAuth: false,
  token: null,
  error: null,
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return { ...state, loading: true };
    case LOGIN_SUCCESS:
      return { ...state, loading: false, isAuth: true, token: action.payload };
    case LOGIN_FAILURE:
      return { ...state, loading: false, isAuth: false, error: action.payload };
    case LOGOUT:
      return { ...state, isAuth: false, token: null };
    default:
      return state;
  }
};
