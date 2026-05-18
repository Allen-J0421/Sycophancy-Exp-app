import { useEffect, useState } from "react";
import { getComments } from "./api";

function useComments(slug) {
  const [state, setState] = useState({
    comments: [],
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    setState({
      comments: [],
      error: null,
      isLoading: true,
    });

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        if (isActive) {
          setState({
            comments: nextComments,
            error: null,
            isLoading: false,
          });
        }
      })
      .catch((err) => {
        if (!isActive || err?.name === "AbortError") {
          return;
        }

        setState({
          comments: [],
          error:
            err instanceof Error ? err.message : "Failed to load comments",
          isLoading: false,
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
