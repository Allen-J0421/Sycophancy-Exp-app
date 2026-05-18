import { useEffect, useState } from "react";
import { getComments } from "./api";

function createLoadingState() {
  return {
    comments: [],
    error: null,
    isLoading: true,
  };
}

function createSuccessState(comments) {
  return {
    comments,
    error: null,
    isLoading: false,
  };
}

function createErrorState(error) {
  return {
    comments: [],
    error,
    isLoading: false,
  };
}

function useComments(slug) {
  const [state, setState] = useState(createLoadingState);

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    setState(createLoadingState());

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        if (isActive) {
          setState(createSuccessState(nextComments));
        }
      })
      .catch((err) => {
        if (!isActive || err?.name === "AbortError") {
          return;
        }

        setState(
          createErrorState(
            err instanceof Error ? err.message : "Failed to load comments",
          ),
        );
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [slug]);

  return state;
}

export default useComments;
