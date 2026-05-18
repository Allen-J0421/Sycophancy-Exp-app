import CommentFeedView from "./CommentFeedView";
import useComments from "./useComments";

function App({ title, slug }) {
  const { comments, error, isLoading } = useComments(slug);

  return (
    <main className="page">
      <h1>{title}</h1>
      <CommentFeedView comments={comments} error={error} isLoading={isLoading} />
    </main>
  );
}

export default App;
