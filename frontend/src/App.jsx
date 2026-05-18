import CommentFeedView from "./CommentFeedView";
import useComments from "./useComments";

function App({ title, slug }) {
  const feed = useComments(slug);

  return (
    <main className="page">
      <h1>{title}</h1>
      <CommentFeedView {...feed} />
    </main>
  );
}

export default App;
