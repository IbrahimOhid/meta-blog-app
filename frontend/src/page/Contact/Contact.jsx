import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight,
  FiClock,
} from "react-icons/fi";

const contactInfo = [
  {
    id: 1,
    title: "Call Us",
    value: "+1 123 456 7890",
    detail: "Available during business hours",
    icon: FiPhone,
  },
  {
    id: 2,
    title: "Email Us",
    value: "contact@wisedoctors.com",
    detail: "We usually reply within 24 hours",
    icon: FiMail,
  },
  {
    id: 3,
    title: "Visit Us",
    value: "123 Health St, Wellness City",
    detail: "We would love to meet you",
    icon: FiMapPin,
  },
];

const faqs = [
  {
    id: 1,
    question: "What are your operating hours?",
    answer: "We operate from 9 AM to 5 PM, Monday to Friday.",
  },
  {
    id: 2,
    question: "How can I book an appointment?",
    answer:
      "You can book an appointment through our website or by calling our office.",
  },
  {
    id: 3,
    question: "Do you offer telemedicine services?",
    answer: "Yes, we offer telemedicine consultations for your convenience.",
  },
];

const Contact = () => {
  return (
    <main className="bg-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 px-4 py-20 text-white sm:py-24 lg:py-28">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-green-50 backdrop-blur-sm">
            We Are Here For You
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Contact <span className="text-green-200">Us</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-green-50/90 sm:text-base">
            Have a question or need assistance? We are always ready to help. Get
            in touch with our friendly team and let us know how we can support
            you.
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-green-200" />
        </div>
      </section>

      {/* ================= CONTACT INFORMATION ================= */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Contact Information
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Get In Touch
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              We are here to help you. Reach out to us via any of the following
              methods.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/10"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition-colors duration-300 group-hover:bg-green-700 group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 break-words text-base font-semibold text-green-700">
                    {item.value}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= MESSAGE SECTION ================= */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Send Us A Message
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Let's Start a
              <span className="block text-green-700">Conversation</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
              We would love to hear from you. Whether you have a question, need
              support, or want to know more about our services, feel free to
              send us a message.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <FiClock className="h-5 w-5" />
                </span>

                <div>
                  <h3 className="font-bold text-slate-900">Working Hours</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Monday – Friday, 9:00 AM – 5:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <FiMail className="h-5 w-5" />
                </span>

                <div>
                  <h3 className="font-bold text-slate-900">Email Support</h3>
                  <p className="mt-1 break-all text-sm text-slate-500">
                    contact@wisedoctors.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/[0.03] sm:p-8 lg:p-9">
            <div className="mb-7">
              <h3 className="text-2xl font-bold text-slate-900">
                Send a Message
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Fill out the form below and we will get back to you as soon as
                possible.
              </p>
            </div>

            <form className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Enter message subject"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
                />
              </div>

              {/* Submit Button */}
              <button
                type="button"
                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition duration-300 hover:bg-green-600 hover:shadow-green-700/30"
              >
                Send Message
                <FiArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* FAQ Heading */}
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              FAQ
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Find answers to some of the most common questions about our
              services.
            </p>
          </div>

          {/* FAQ Cards */}
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-green-300 hover:shadow-md sm:p-6"
              >
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {faq.question}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
