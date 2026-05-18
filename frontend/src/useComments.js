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

    function dispatchIfActive(action) {
      if (isActive) {
        dispatch(action);
      }
    }

    dispatch({ type: "load" });

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        dispatchIfActive({ type: "success", comments: nextComments });
      })
      .catch((err) => {
        dispatchIfActive({ type: "failure", message: err.message });
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [slug]);

  return { comments, error };
}

export default useComments;
