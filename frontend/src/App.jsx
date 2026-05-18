import CommentFeed from "./components/CommentFeed";

const SLUG = "a1";

function App() {
  return (
    <main className="page">
      <h1>Feed</h1>
      <CommentFeed slug={SLUG} />
    </main>
  );
}

export default App;
