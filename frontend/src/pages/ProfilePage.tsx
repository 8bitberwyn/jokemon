import Home from "../assets/bg/home.png"

export default function ProfilePage() {
  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${Home})` }}>
      <h1>Your Profile</h1>
      <p>Manage your player account.</p>
    </section>
  );
}
