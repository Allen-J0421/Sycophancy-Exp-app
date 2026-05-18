import { useEffect, useReducer } from "react";
import { getComments } from "./api";

function createLoadingState() {
  return {
    status: "loading",
    comments: [],
    error: null,
  };
}

const initialState = createLoadingState();

function commentsReducer(state, action) {
  switch (action.type) {
    case "loading":
      return createLoadingState();
    case "success":
      return {
        status: "success",
        comments: action.comments,
        error: null,
      };
    case "error":
      return {
        status: "error",
        comments: [],
        error: action.error,
      };
    default:
      return state;
  }
}

function useComments(slug) {
  const [state, dispatch] = useReducer(commentsReducer, initialState);

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    dispatch({ type: "loading" });

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        if (isActive) {
          dispatch({ type: "success", comments: nextComments });
        }
      })
      .catch((err) => {
        if (!isActive || err?.name === "AbortError") {
          return;
        }

        dispatch({
          type: "error",
          error:
            err instanceof Error ? err.message : "Failed to load comments",
        });
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [slug]);

  return state;
}

export default useComments;
