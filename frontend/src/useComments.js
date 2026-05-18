import { useEffect, useState } from "react";
import { getComments } from "./api";

function useComments(slug) {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;

    setError(null);

    getComments(slug)
      .then((nextComments) => {
        if (isActive) {
          setComments(nextComments);
        }
      })
      .catch((err) => {
        if (isActive) {
          setError(err.message);
        }
      });

    return () => {
      isActive = false;
    };
  }, [slug]);

  return { comments, error };
}

export default useComments;
