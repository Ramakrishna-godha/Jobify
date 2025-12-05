// app/page.tsx
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import LandingImg from "@/assets/main.svg";

const HomePage = () => {
  return (
    <main>
      <header className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        {/* Logo from /public/logo.svg */}
        <Image
          src="/logo.svg"
          alt="Jobify logo"
          width={140}
          height={50}
          priority
        />
      </header>
      <section className="max-w-6xl mx-auto px-4 sm:px-8 h-screen grid -mt-20 lg:grid-cols-[1fr,400px] items-center ">
        <div>
          <h1 className="capitalize text-4xl md:text-7xl font-bold">
            Job <span className="text-primary">Tracking</span> App
          </h1>
          <p className="leading-loose max-w-md mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit porro
            fugiat aperiam molestiae similique eum sapiente natus doloremque
            iste officia cupiditate possimus velit, omnis harum neque cumque
            quaerat consectetur distinctio.
          </p>
          <Button
            asChild
            className="mt-4"
          >
            <Link href="/add-job">Get Started</Link>
          </Button>
        </div>
        <Image
          src={LandingImg}
          alt="landing"
          className="hidden lg:block"
        />
      </section>
    </main>
  );
};

export default HomePage;
