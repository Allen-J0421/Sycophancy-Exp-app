import { useEffect, useReducer } from "react";
import { getComments } from "./api";

const initialState = {
  comments: [],
  error: null,
};

const COMMENT_ACTION = {
  load: "load",
  success: "success",
  failure: "failure",
};

function commentsReducer(state, action) {
  switch (action.type) {
    case COMMENT_ACTION.load:
      return { ...state, error: null };
    case COMMENT_ACTION.success:
      return { comments: action.comments, error: null };
    case COMMENT_ACTION.failure:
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

    dispatch({ type: COMMENT_ACTION.load });

    getComments(slug, { signal: controller.signal })
      .then((nextComments) => {
        dispatchIfActive({
          type: COMMENT_ACTION.success,
          comments: nextComments,
        });
      })
      .catch((err) => {
        dispatchIfActive({
          type: COMMENT_ACTION.failure,
          message: err.message,
        });
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [slug]);

  return { comments, error };
}

export default useComments;
