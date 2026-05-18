import CommentFeed from "./CommentFeed";

function App({ title, slug }) {
  return (
    <main className="page">
      <h1>{title}</h1>
      <CommentFeed slug={slug} />
    </main>
  );
}

export default App;
