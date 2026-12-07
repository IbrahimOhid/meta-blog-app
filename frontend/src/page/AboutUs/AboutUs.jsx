import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import NewsLetter from "../../components/NewsLetter/NewsLetter";

const teamMembers = [
  {
    id: 1,
    name: "Alper Kamu",
    role: "UI Developer",
    image: "https://dummyimage.com/600x600",
    description:
      "Creative UI developer passionate about building beautiful and user-friendly digital experiences.",
    social: {
      facebook: "#",
      twitter: "#",
      whatsapp: "#",
    },
  },
  {
    id: 2,
    name: "Holden Caulfield",
    role: "Frontend Developer",
    image: "https://dummyimage.com/601x601",
    description:
      "Focused on creating responsive interfaces and delivering seamless user experiences.",
    social: {
      facebook: "#",
      twitter: "#",
      whatsapp: "#",
    },
  },
  {
    id: 3,
    name: "Atticus Finch",
    role: "UI/UX Designer",
    image: "https://dummyimage.com/602x602",
    description:
      "Passionate designer who turns ideas into meaningful and engaging digital products.",
    social: {
      facebook: "#",
      twitter: "#",
      whatsapp: "#",
    },
  },
  {
    id: 4,
    name: "Henry Letham",
    role: "Full Stack Developer",
    image: "https://dummyimage.com/603x603",
    description:
      "Building scalable web applications with modern technologies and clean code.",
    social: {
      facebook: "#",
      twitter: "#",
      whatsapp: "#",
    },
  },
];


const AboutUs = () => {
  return (
    <div className="container-section">
      {/* about us */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="max-w-lg">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            About Us
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed quis
            eros at lacus feugiat hendrerit sed ut tortor. Suspendisse et magna
            quis elit efficitur consequat. Mauris eleifend velit a pretium
            iaculis. Donec sagittis velit et magna euismod, vel aliquet nulla
            malesuada. Nunc pharetra massa lectus, a fermentum arcu volutpat
            vel.
          </p>
          <div className="mt-8">
            <a
              href="#"
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              Learn more about us
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>
        <div className="mt-12 md:mt-0">
          <img
            src="https://plus.unsplash.com/premium_photo-1683309565422-77818a287060?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="About Us Image"
            className="object-cover rounded-lg shadow-md"
          />
        </div>
      </div>
      {/* team */}
      <div className="py-20">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            Our Team
          </span>

          <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Meet Our <span className="text-blue-600">Team</span>
          </h2>

          <p className="text-sm leading-7 text-slate-500 sm:text-base">
            Meet the creative minds behind our success. Our dedicated team works
            together to turn ideas into meaningful digital experiences.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-blue-600" />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-5"
            >
              {/* Member Image */}
              <div className="relative mb-5 overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-64 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 sm:h-60 lg:h-64"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Member Details */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                  {member.name}
                </h3>

                <p className="mb-3 mt-1 text-sm font-semibold text-blue-600">
                  {member.role}
                </p>

                <p className="mb-5 text-sm leading-6 text-slate-500">
                  {member.description}
                </p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={member.social.facebook}
                    aria-label={`${member.name} Facebook`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                  >
                    <FaFacebookF className="h-4 w-4" />
                  </a>

                  <a
                    href={member.social.twitter}
                    aria-label={`${member.name} Twitter`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:border-sky-500 hover:bg-sky-500 hover:text-white"
                  >
                    <FaTwitter className="h-4 w-4" />
                  </a>

                  <a
                    href={member.social.whatsapp}
                    aria-label={`${member.name} WhatsApp`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:border-green-500 hover:bg-green-500 hover:text-white"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NewsLetter/>
    </div>
  );
};

export default AboutUs;
