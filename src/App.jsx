import React, { useState, useEffect } from 'react';

import Navbar from './Components/navbar'; 
import Header from './Components/header';
import About from './Components/About';
import Project from './Components/Project'; 
import Footer from './Components/Footer';
import LoaderVideo from './assets/loading animation.mp4'; 
import Contact from './Components/Contact';

const App = () => {
  
  const [loading, setLoading] = useState(true);

  // 🔥 control Tawk chat
  useEffect(() => {
    if (!loading && window.Tawk_API) {
      window.Tawk_API.showWidget(); // show after loading
    }
  }, [loading]);

  // 🔴 Loader screen
  if (loading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <video
          src={LoaderVideo}
          autoPlay
          muted
          playsInline
          onEnded={() => setLoading(false)}
          className="w-170 h-80 object-cover"
        />
      </div>
    );
  }



  // const App = () => {
  // const [loading, setLoading] = useState(true);

  // // Loader Screen
  // if (loading) {
  //   return (
  //     <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
  //       <video
  //         src={LoaderVideo}
  //         autoPlay
  //         muted
  //         playsInline
  //         onEnded={() => setLoading(false)}
  //         className="w-[700px] h-[320px] object-cover rounded-xl"
  //       />
  //     </div>
  //   );
  // }


  // 🟢 Main website
  return (
    <div className="scroll-smooth">
      <Navbar />
      <Header />

      <br/><br/><br/><br/>

      <About/>
      <Project/>

      <br/><br/><br/><br/>
      
      <Contact />
      <Footer/>
    </div>
  );
};

export default App;