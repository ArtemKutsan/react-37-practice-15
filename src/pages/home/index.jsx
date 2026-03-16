// src/pages/home/index.jsx
import Meta from '../../components/Meta';

function HomePage() {
  return (
    <>
      <Meta title="Главная" />

      <div className="container max-w-3xl prose">
        <h1>React 37 Practice 15</h1>
        <h2>Мемоизация в React</h2>
      </div>
    </>
  );
}

export default HomePage;
