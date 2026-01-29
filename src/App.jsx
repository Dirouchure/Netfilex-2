 import Header from "./components/Header";
import Banner from "./components/Banner";
import Row from "./components/Row";
import Footer from "./components/Footer";
import { requests } from "./api";

function App() {
  return (
    <>
      <Header />

      <main style={{ marginTop: "70px" }}>
        <Banner />

        <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
        <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
        <Row title="Action Movies" fetchUrl={requests.fetchAction} />
        <Row title="Comedy Movies" fetchUrl={requests.fetchComedy} />
      </main>

      <Footer />
    </>
  );
}

export default App;
