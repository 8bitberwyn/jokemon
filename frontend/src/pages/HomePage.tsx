import Home from "../assets/bg/home.png"
import Logo from "../assets/bg/logo.png"


export default function HomePage() {
  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${Home})` }}>
        <div>
          <img src={Logo} className="block mx-auto max-w-full h-auto"/>
        </div>
      
    </section>
  );
}
