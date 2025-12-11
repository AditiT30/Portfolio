import './App.css'
import A_icon from './assets/images/logo.png';
import Avatar_image from './assets/images/Avatar_image.png';
import github_icon from './assets/images/sm_logos/Github_icon.png';
import linkedIn_icon from './assets/images/sm_logos/LinkedIn_icon.png';
import twitter_icon from './assets/images/sm_logos/Twitter_icon.png';
import instagram_icon from './assets/images/sm_logos/Insta_Logo.png';
import Sidebar from "./components/Sidebar/Sidebar.jsx";

function App() {

  return (
      // WRAPPER
    <div className=" bg-[#FFDD55] min-w-[320px] min-h-screen px-[16px] pb-[36px] flex flex-col  gap-[46px] md:gap-[80px] ">
        {/*HEADER*/}
        <div className="bg-black rounded-b-[36px] flex flex-row justify-between items-center pl-[24px] pr-[36px] py-[8px] ">
            <img src={A_icon} alt="logo" className="" />
            <div className="hidden md:flex flex-row md:justify-between md:w-3/4  ">
            <a className="text-white font-montserrat font-semibold text-xl md:text-[3xl] lg:text-[4xl]" href="">Home</a>
            <a className="text-white font-montserrat font-semibold text-xl md:text-[3xl] lg:text-[4xl]" href="#about">About Me</a>
            <a className="text-white font-montserrat font-semibold text-xl md:text-[3xl] lg:text-[4xl]" href="#projects">Projects</a>
            <a className="text-white font-montserrat font-semibold text-xl md:text-[3xl] lg:text-[4xl]" href="https://medium.com/@mtstar98765" target="_blank" rel="noopener noreferrer" >Blog</a>
            </div>
        </div>
        {/*MAIN-CONTENT-SECTION-1*/}
        <div className=" flex flex-col md:flex-row  justify-center items-center  gap-[46px]  ">
            {/*TEXT+BUTTONS-DIV*/}
            <div className="flex flex-col gap-[36px]  md:w-1/2 w-full ">
                <div className="font-montserrat font-extrabold text-[48px] md:text-[64px] leading-tight text-[#18191F]">Hello , <br></br>
                    I'm Aditi
                </div>
                <div className="font-montserrat font-semibold text-[25px] leading-snug text-[#474A57] ">Fullstack
                    Developer , <br></br>
                    Inclined towards Frontend
                </div>
                <div className="flex flex-col md:flex-row gap-[20px]">
                    <a
                        href="https://sorts.pro/J0yJVV"  target="_blank" rel="noopener noreferrer" className="bg-black rounded-[15px] shadow-[4px_4px_4px_#00C6AE] font-montserrat font-bold text-[20px]  text-white py-[12px] px-[30px] ">Hire Me</a>
                    <a href="/resume.%20(2).pdf" download="my_resume.pdf" target="_blank" rel="noopener noreferrer" className="bg-black text-center rounded-[15px] shadow-[4px_4px_4px_#00C6AE] font-montserrat font-bold text-[20px]   text-white py-[12px] px-[30px] ">Download CV</a>
                </div>
            </div>
            {/*IMAGE-DIV*/}
            <div className="w-full md:w-1/2 max-w-[511px] h-auto aspect-[511/638]  ">
            <img src={Avatar_image} alt="avatar" className="rounded-[10px] object-cover "/>
            </div>
            {/*FLOATING-ELEMENTS*/}
            <div className="flex md:flex-col flex-row gap-[8px]">
                  <a href="https://github.com/AditiT30" target="_blank" rel="noopener noreferrer"><img src={github_icon} alt="icon_1" className="hover:scale-110  h-[64px] w-[64px] md:w-[96px] md:h-[96px] rounded-full" /></a>
                <a href="https://sorts.pro/J0yJVV" target="_blank" rel="noopener noreferrer"><img src={linkedIn_icon} alt="icon_2" className="hover:scale-110 rounded-full h-[64px] w-[64px] md:w-[96px] md:h-[96px]"/></a>
                <a href="https://x.com/z_index0" target="_blank" rel="noopener noreferrer"><img src={twitter_icon} alt="icon_3" className="hover:scale-110 rounded-full h-[64px] w-[64px] md:w-[96px] md:h-[96px]"/></a>
                <a href="https://url-shortener.me/2Y4C" target="_blank" rel="noopener noreferrer">  <img src={instagram_icon} alt="icon_4" className="hover:scale-110 rounded-full h-[64px] w-[64px] md:w-[96px] md:h-[96px]"/></a>
            </div>
        </div>
        {/*SECTION-2*/}
        <div className="flex flex-col md:flex-row gap-[48px] items-stretch">
            {/* Card 1: About me */}
            <div id="about" className="bg-black rounded-[20px] flex-1 flex flex-col h-full p-[16px] md:p-[48px] gap-[16px] md:gap-[36px] shadow-[8px_8px_8px_#00C6AE]">
                <div className="font-montserrat font-extrabold text-[24px] md:text-[36px] leading-tight text-white">
                    About me
                </div>
                <div className="font-montserrat font-bold text-[24px] md:text-[36px] text-[#FFDD55]">
                    Full Stack Developer
                </div>
                <div className="font-montserrat font-bold text-[16px] md:text-[24px] text-white">
                    I am a Full Stack Developer with a deep love for the visual side of software
                    engineering. While I am proficient in building scalable backends with
                    Node.js, my heart lies in the frontend , crafting intuitive, engaging, and
                    responsive interfaces.
                    <br /> My workflow involves translating complex requirements into smooth user
                    experiences using React and Tailwind CSS.
                    <br />I believe that a great application should not only work flawlessly but
                    also look beautiful while doing it.{" "}
                </div>
            </div>

            {/* Card 2: Projects */}
            <div id="projects" className="bg-black rounded-[20px] flex-1 flex flex-col h-full p-[16px] md:p-[48px] gap-[16px] md:gap-[36px] shadow-[8px_8px_8px_#00C6AE]">
                <div className="font-montserrat font-extrabold text-[24px] md:text-[36px] leading-tight text-white">
                    Projects
                </div>
                <div className="font-montserrat font-bold text-[24px] md:text-[36px] text-[#FFDD55]">
                    To be updated
                </div>
                <div className="font-montserrat font-bold text-[16px] md:text-[24px] text-white">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus
                    ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus
                    duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar
                    vivamus fringilla lacus nec metus bibendum egestas.
                    <br></br>Iaculis massa nisl
                    malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class
                    aptent taciti sociosqu.
                    <br></br>Ad litora torquent per conubia nostra inceptos
                    himenaeos.
                </div>
            </div>
        </div>

    </div>
  )
}

export default App
