import { useEffect, useReducer } from "react";
import { getComments } from "./api";

const initialState = {
  comments: [],
  error: null,
};

function commentsReducer(state, action) {
  switch (action.type) {
    case "load":
      return { ...state, error: null };
    case "success":
      return { comments: action.comments, error: null };
    case "failure":
      return { ...state, error: action.message };
    default:
      return state;
  }
}

function useComments(slug) {
  const [{ comments, error }, dispatch] = useReducer(
    commentsReducer,
    initialState,
  );

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    dispatch({ type: "load" });

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        if (isActive) {
          dispatch({ type: "success", comments: nextComments });
        }
      })
      .catch((err) => {
        if (isActive) {
          dispatch({ type: "failure", message: err.message });
        }
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [slug]);

  return { comments, error };
}

export default useComments;
