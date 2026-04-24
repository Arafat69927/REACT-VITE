import { IoChatbubbleEllipsesSharp } from "react-icons/io5";


const Footer = () => {



  return (
    <footer className="bg-gray-900 text-white py-10 px-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">

        {/* Column 1 */}
        <div>
          <h2 className="font-bold text-lg mb-2">About</h2>
          <p className="text-gray-400 text-sm">
            I am a frontend developer building modern UI.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="font-bold text-lg mb-2">Links</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li><a href="#home">Home</a></li>
            <li><a href="#project">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
         

          <h2 className="font-bold text-lg mt-3 mb-2">Contact</h2>
          <p className="text-gray-400 text-sm cursor-pointer">
            <u><i>arafatkhan43476@gmail.com</i></u>
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 text-sm mt-6">
        © 2026 Yeasin-Arafat
      </div>

    </footer>
  );
};

export default Footer;