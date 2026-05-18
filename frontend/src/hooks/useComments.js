import { useEffect, useState } from "react";
import { getComments } from "../api/comments";

export function useComments(slug) {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setError(null);

    getComments(slug, { signal: controller.signal })
      .then(setComments)
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
      });

    return () => controller.abort();
  }, [slug]);

  return { comments, error };
}
