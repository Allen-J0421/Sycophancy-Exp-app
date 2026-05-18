import useComments from "./useComments";
import CommentFeedView from "./CommentFeedView";

function CommentFeed({ slug }) {
  const { status, comments, error } = useComments(slug);

  return <CommentFeedView status={status} comments={comments} error={error} />;
}

export default CommentFeed;
