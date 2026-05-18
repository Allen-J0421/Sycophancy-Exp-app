import useComments from "./useComments";
import CommentFeedView from "./CommentFeedView";

function CommentFeed({ slug }) {
  const feed = useComments(slug);

  return <CommentFeedView {...feed} />;
}

export default CommentFeed;
