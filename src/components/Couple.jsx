import groom1Img from "../assets/groom1.png";
import bride1Img from "../assets/bride1.png";

export default function Couple() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center gap-6 overflow-hidden bg-stone-900 px-6 py-16 text-center text-white">
      <p className="text-3xl font-semibold text-amber-100 md:text-6xl" style={{ fontFamily: '"Sacramento", cursive' }}>
        Assalamualaikum Wr Wb
      </p>
      <p className="mx-auto max-w-4xl text-center text-base text-stone-300 md:text-xl">Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara(i) dalam rangkaian acara resepsi pernikahan putra-putri kami :</p>

      <div className="couple-profiles mx-auto mt-4 flex w-full max-w-5xl flex-col items-center justify-center gap-8 px-2 md:flex-row md:items-stretch">
        <div className="profile-card flex w-full max-w-115 flex-col items-center rounded-2xl border border-amber-200/20 border-t-4 border-b-4 border-t-amber-300/80 border-b-amber-300/80 bg-stone-800/85 p-8 text-center shadow-2xl backdrop-blur-sm md:p-10">
          <img src={groom1Img} alt="Foto Abizar Ar Rifa'i" className="mx-auto mb-6 block h-55 w-55 rounded-full border-4 border-amber-300/70 object-cover shadow-lg" />
          <h3 className="mt-1 text-2xl font-bold text-amber-200 md:text-[2rem]">Abizar Ar Rifa&apos;i</h3>
          <p className="mt-3 text-base font-semibold text-amber-100 md:text-base">Putra Tunggal</p>
          <p className="mt-1 text-sm text-stone-300 md:text-base">Bapak Samsudin Bahtiar &amp; Ibu Sri Mulyani</p>
        </div>

        <div className="profile-card flex w-full max-w-115 flex-col items-center rounded-2xl border border-amber-200/20 border-t-4 border-b-4 border-t-amber-300/80 border-b-amber-300/80 bg-stone-800/85 p-8 text-center shadow-2xl backdrop-blur-sm md:p-10">
          <img src={bride1Img} alt="Foto Siti Fatimatuzzahra" className="mx-auto mb-6 block h-55 w-55 rounded-full border-4 border-amber-300/70 object-cover shadow-lg" />
          <h3 className="mt-1 text-2xl font-bold text-amber-200 md:text-[2rem]">Siti Fatimatuzzahra</h3>
          <p className="mt-3 text-base font-semibold text-amber-100 md:text-base">Putri Pertama</p>
          <p className="mt-1 text-sm text-stone-300 md:text-base">Bapak Acep &amp; Ibu Siti Komariah</p>
        </div>
      </div>
    </section>
  );
}
