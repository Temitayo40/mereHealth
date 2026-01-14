import heroImg1 from "@/assets/hero-img-1.jpg";
import AnimatedButton from "../../components/AnimatedButton";
export default function HeroSection() {
  const slider = document.getElementById("slider");
  const dots = document.querySelectorAll("#dot-indicators span");
  let currentSlide = 0;
  const totalSlides = dots.length;

  function goToSlide(index: number) {
    if (slider) {
      const slideWidth = slider.clientWidth;
      slider.style.transform = `translateX(-${index * slideWidth}px)`;
      dots.forEach((dot) => dot.classList.remove("bg-black"));
      dots[index].classList.add("bg-black");
    }
  }

  function autoSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
  }
  setInterval(autoSlide, 5000);

  goToSlide(currentSlide);
  return (
    <section
      className="bg-[#EEF0FF] bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gradient-bg-with-grid.png')] bg-cover
      "
    >
      <div className="container mx-auto px-4 lg:px-16 py-24 lg:py-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* --- TEXT CONTENT --- */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
            HERTSMERE VALLEY{" "}
            <span className="text-indigo-600">CARE SERVICES</span> LIMITEDS
          </h1>

          <p className="text-slate-600 text-lg max-w-lg">
            At Hertsmere Valley care, we believe that every great thing begins
            with great people. A unique focus on continuous training and
            development of our workers is our fundamental strength of
            excellence. We have many opportunities available offering flexible
            working hours, day, night shifts and weekends..
          </p>
          {/* <p className="text-slate-600 text-lg max-w-lg">
            Providing high-quality home care services that support independence,
            dignity, and wellbeing. We bring professional care right to your
            doorstep.
          </p> */}

          <div className="flex gap-4 pt-2">
            {/* <button className="bg-primary-green text-white px-6 py-3 rounded-xl text-sm font-semibold shadow hover:shadow-lg transition-all">
              Get Started
            </button> */}
            <AnimatedButton btnText="Get Started" />
            <button className="border border-primary-green text-primary-green px-6 py-3 rounded-xl text-sm font-semibold hover:bg-primary-green/10 transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* --- HERO IMAGE --- */}
        <div className="relative">
          {/* <img
            src={heroImg1}
            alt="Caregiver supporting an elderly person"
            className="rounded-3xl shadow-xl w-full object-cover"
          /> */}
          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-3xl overflow-hidden relative">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  id="slider"
                >
                  <img
                    src={heroImg1}
                    className="w-full rounded-3xl shrink-0"
                    alt="Slide 1"
                  />
                  <img
                    src="https://plus.unsplash.com/premium_photo-1663036988004-3e134ce59780?w=500&auto=format&fit=crop"
                    // src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/gallery/slide2.png"
                    className="w-full rounded-3xl shrink-0"
                    alt="Slide 2"
                  />
                  <img
                    src="https://plus.unsplash.com/premium_photo-1663036804731-26c60216c70d?w=500&auto=format&fit=crop"
                    className="w-full rounded-3xl shrink-0"
                    alt="Slide 3"
                  />
                  <img
                    src="https://plus.unsplash.com/premium_photo-1663047145048-47ea6d792c0b?w=500&auto=format&fit=crop"
                    className="w-full rounded-3xl shrink-0"
                    alt="Slide 4"
                  />
                  <img
                    src="https://plus.unsplash.com/premium_photo-1681995510954-389661a6d6cf?q=80&w=1123&auto=format&fit=crop"
                    className="w-full rounded-3xl shrink-0"
                    alt="Slide 5"
                  />
                </div>
              </div>
              <div
                className="flex items-center mt-5 space-x-2"
                id="dot-indicators"
              >
                <span className="w-3 h-3 bg-black/20 rounded-full"></span>
                <span className="w-3 h-3 bg-black/20 rounded-full"></span>
                <span className="w-3 h-3 bg-black/20 rounded-full"></span>
                <span className="w-3 h-3 bg-black/20 rounded-full"></span>
                <span className="w-3 h-3 bg-black/20 rounded-full"></span>
              </div>
            </div>
          </div>

          {/* Soft circular accent */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-green/20 rounded-full blur-xl"></div>
        </div>
      </div>
    </section>
  );
}
