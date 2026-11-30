import quoteBg from "../assets/qoute.jpg";

export default function Quote() {
  return (
    <section
      className="parallax-section flex min-h-125 items-center justify-center bg-cover bg-center bg-no-repeat md:bg-fixed"
      style={{
        backgroundImage: `url(${quoteBg})`,
        textShadow: "2px 2px 4px #f4f4f4",
      }}
    >
      <div className="mx-4 max-w-4xl border-10 border-double border-[#cccccc] bg-white/20 p-5 text-center text-[12px] font-semibold backdrop-blur-[2px] md:mx-12 md:p-6 md:text-lg">
        <h2 className="mb-4 leading-relaxed">
          &ldquo;Dan Diantara tanda-tanda kekuasaan-Nya diciptakan-Nya untukmu pasangan hidup dari jenismu sendiri supaya kamu dapat ketenangn hati dan dijadikannya kasih sayang diantara kamu. Sesungguhnya yang demikian menjadi tanda-tanda
          kebesaran-Nya bagi orang-orang yang berpikir.&rdquo;
        </h2>
        <h1 className="text-2xl font-semibold md:text-3xl">~ Q.S. Ar-Rum: 21 ~</h1>
      </div>
    </section>
  );
}
