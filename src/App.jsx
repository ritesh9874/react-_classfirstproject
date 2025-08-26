// //  import React from "react";

// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import Home from "./pages/Home";
// // import About from "./pages/About";
// // import Team from "./pages/Team";
// // import Contact from "./pages/Contact";

// // import Navbar from "./components/Navbar";

// // const App = () => {
// //   return (
// //     <>
// //       <Router>
// //         <Navbar />
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/about" element={<About />} />
// //           <Route path="/team" element={<Team />} />
// //           <Route path="/contact" element={<Contact />} />
// //         </Routes>
// //       </Router>
// //     </>
// //   );
// // };

// // export default App;

// // // // ************************************************************************************* counter
// import React from "react";
// import Counter from "./components/Counter";

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;

// ***********************************CARD PROJECT******************************//
import React from 'react';

const cardStyle = {
  border: '1px solid #ddd',
  boxShadow: '0 2px 8px rgba(0,0,0,0.09)',
  borderRadius: '10px',
  padding: '20px',
  margin: '20px',
  width: '250px',
  textAlign: 'center',
  background: '#fff',
  display: 'inline-block',
  verticalAlign: 'top'
};

const cardsData = [
  { title: "NAME-RITESH", desc: "This is the first card." },
  { title: "NAME-RITESH", desc: "Second card goes here." },
  { title: "RITESH", desc: "Third card info." },
  { title: "RITE", desc: "Description for card four." },
  { title: "C", desc: "Fifth and last card." },
];

export default function App() {
  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      {cardsData.map((card, idx) => (
        <div key={idx} style={cardStyle}>
          <h3>{card.title}</h3>
          <p>{card.desc}</p>
        </div>
      ))}
    </div>
  );
}