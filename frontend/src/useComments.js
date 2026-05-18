import { useEffect, useState } from "react";
import { getComments } from "./api";

function useComments(slug) {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    setComments([]);
    setError(null);
    setIsLoading(true);

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        if (isActive) {
          setComments(nextComments);
        }
      })
      .catch((err) => {
        if (!isActive || err?.name === "AbortError") {
          return;
        }

        setError(err instanceof Error ? err.message : "Failed to load comments");
      })
      .finally(() => {
        if (isActive && !controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [slug]);

  return { comments, error, isLoading };
}

export default useComments;
