import { useEffect, useReducer } from "react";
import { getComments } from "./api";
import { commentsReducer, createLoadingState } from "./commentFeedState";

function useComments(slug) {
  const [state, dispatch] = useReducer(
    commentsReducer,
    undefined,
    createLoadingState,
  );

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
