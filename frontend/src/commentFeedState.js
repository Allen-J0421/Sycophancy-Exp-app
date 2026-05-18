export const COMMENT_FEED_STATUS = {
  loading: "loading",
  success: "success",
  error: "error",
};

export function createLoadingState() {
  return {
    status: COMMENT_FEED_STATUS.loading,
    comments: [],
    error: null,
  };
}

function createSuccessState(comments) {
  return {
    status: COMMENT_FEED_STATUS.success,
    comments,
    error: null,
  };
}

function createErrorState(error) {
  return {
    status: COMMENT_FEED_STATUS.error,
    comments: [],
    error,
  };
}

export function commentsReducer(state, action) {
  switch (action.type) {
    case "loading":
      return createLoadingState();
    case "success":
      return createSuccessState(action.comments);
    case "error":
      return createErrorState(action.error);
    default:
      return state;
  }
}
