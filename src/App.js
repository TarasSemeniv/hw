
import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getPosts } from './thunks/postsThunk';

function App() {
  const dispatch = useDispatch();
  const posts = useSelector(state => state.posts)

  useEffect(() => {
    dispatch(getPosts())
  }, [dispatch])

  return (
    <div className="App">
      <h1>Posts</h1>
      {posts.data.map((post) =>
         <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>)}
    </div>
  );
}

export default App;
