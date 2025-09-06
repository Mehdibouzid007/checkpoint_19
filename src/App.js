import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css';
import Barrenav from './components/Barnav';
import Footer from './components/Footer';
import Carte from './components/Carte';

function App() {
  return (
    <div className="App">
   <Barrenav />
   <Carte title="messi" imgSRC="https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQZfvIrgWHnwMb69HpfINqslLuok8QQsHt09R86LCraxVUzOr24E18b0WSpjtjOlRB7eAvDBelSg31C_fo" name="image" description="best ever" number="10" position="attacker" />
   <Carte title="ronaldo" imgSRC="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSJ8d4Nqh1j5UqCxwipt1pyMfjMMEA8S-dnsLLzv5VbfPqrk3Bpjh_gsT4aLPhRNNRSZ_BzieEVPCpB6mU" name="image" description="machine"number="7" position="attacker" />
   <Carte title="neymar" imgSRC="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRXtQMNQG8HNDGU1mhblj_JeYPwgfmErSZ8c7eFwkPZ-6FDhnZlNkLqF9Ag5iKOqm_LVsIOCx3a8GYTMKovUp6nGY9td-_hOcWndRoyWg" name="image" description="skillful" number="10" position="attacker" />
   <Carte title="mbappe" imgSRC="https://assets.realmadrid.com/is/image/realmadrid/MBAPPE_EQUIPO_CARITA_550X650%20%E2%80%93%201_v2?$Mobile$&fit=wrap&wid=420" name="image" description="speedy" number="7" position="attacker" />
   <div style={{height: '100vh'}}></div>
  
   <Footer />
    </div>
  );
}

export default App;
