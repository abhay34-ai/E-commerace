import Nav from '../component/Nav';
import Sidebar from '../component/Sidebar';
import './styles/Home.css'; // Import CSS

function Home() {
  return (
    <div className="home-container">
      <Nav />
      <Sidebar />

      <div className="home-content">
        <h1 className="home-title">OneCart Admin Panel</h1>
        <div className="home-sections">
          {/* Add dashboard cards or stats here */}
        </div>
      </div>
    </div>
  );
}

export default Home;



