import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-12-27T08:00:00+07:00").getTime();

function calculateTimeLeft() {
  const distance = TARGET_DATE - Date.now();

  if (distance <= 0) {
    return { isLive: true, days: "00", hours: "00", minutes: "00", seconds: "00" };
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  return {
    isLive: false,
    days: Math.floor(distance / day)
      .toString()
      .padStart(2, "0"),
    hours: Math.floor((distance % day) / hour)
      .toString()
      .padStart(2, "0"),
    minutes: Math.floor((distance % hour) / minute)
      .toString()
      .padStart(2, "0"),
    seconds: Math.floor((distance % minute) / second)
      .toString()
      .padStart(2, "0"),
  };
}

export default function Event() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="eventPage" className="event relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-stone-900 px-4 py-12 text-center text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="containerEvent mx-auto w-full max-w-5xl">
        {/* Heading */}
        <div className="heading-event">
          <h2 className="text-3xl leading-snug font-bold text-amber-100 sm:text-5xl " style={{ fontFamily: '"Sacramento", cursive' }}>
            Our <span className="text-amber-200">Special</span>
            <br />
            <span className="text-amber-200">Wedding</span> Event
          </h2>
        </div>

        {/* Countdown */}
        <div className="countdown-section px-1 py-8 text-center sm:px-4 sm:py-10 lg:py-12">
          {timeLeft.isLive ? (
            <div className="event-live-minimal flex items-center justify-center gap-3 sm:gap-4">
              <div className="line h-px max-w-12 flex-1 bg-amber-300/70 sm:max-w-20" />
              <p className="text-xs font-semibold tracking-wider text-amber-100 sm:text-base lg:text-lg">HARI BAHAGIA KAMI SEDANG BERLANGSUNG</p>
              <div className="line h-px max-w-12 flex-1 bg-amber-300/70 sm:max-w-20" />
            </div>
          ) : (
            <div id="countdownTimer" className="countdown-wrapper mx-auto flex max-w-full flex-nowrap items-center justify-center gap-1 sm:gap-3 lg:gap-4">
              {[
                { id: "days", label: "Hari", value: timeLeft.days },
                { id: "hours", label: "Jam", value: timeLeft.hours },
                { id: "minutes", label: "Menit", value: timeLeft.minutes },
                { id: "seconds", label: "Detik", value: timeLeft.seconds },
              ].map((item, index, arr) => (
                <div key={item.id} className="flex items-center gap-1 sm:gap-3 lg:gap-4">
                  <div className="time-block flex min-w-14 flex-col items-center rounded-full border border-amber-200/25 bg-stone-800/90 px-2.5 py-2.5 text-amber-100 shadow-lg sm:min-w-22 sm:px-6 sm:py-4 lg:min-w-26 lg:px-8 lg:py-5">
                    <span id={item.id} className="text-lg leading-tight font-semibold text-amber-200 sm:text-3xl lg:text-4xl">
                      {item.value}
                    </span>
                    <small className="mt-0.5 text-[9px] font-medium tracking-wider text-stone-300 uppercase sm:mt-1 sm:text-xs">{item.label}</small>
                  </div>
                  {index < arr.length - 1 && <span className="separator text-base font-bold text-amber-300/80 sm:text-3xl lg:text-4xl">:</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event Details */}
        <div className="event-details mx-auto mt-2 flex w-full flex-col items-center justify-center gap-6 text-sm text-stone-300 sm:gap-8 sm:text-base lg:flex-row lg:items-stretch">
          <div className="event-card flex w-full max-w-115 flex-col justify-between gap-4 rounded-2xl border border-amber-200/20 border-t-4 border-b-4 border-t-amber-300/80 border-b-amber-300/80 bg-stone-800/85 p-5 text-center shadow-2xl backdrop-blur-sm sm:max-w-135 sm:p-8 lg:max-w-145 lg:p-10">
            <div className="event-header flex flex-col items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9 text-amber-300 sm:h-11 sm:w-11 lg:h-12 lg:w-12">
                <path d="M11.584 2.376a.75.75 0 0 1 .832 0l9 6a.75.75 0 1 1-.832 1.248L12 3.901 3.416 9.624a.75.75 0 0 1-.832-1.248l9-6Z" />
                <path
                  fillRule="evenodd"
                  d="M20.25 10.332v9.918H21a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5h.75v-9.918a.75.75 0 0 1 .634-.74A49.109 49.109 0 0 1 12 9c2.59 0 5.134.202 7.616.592a.75.75 0 0 1 .634.74Zm-7.5 2.418a.75.75 0 0 0-1.5 0v6.75a.75.75 0 0 0 1.5 0v-6.75Zm3-.75a.75.75 0 0 1 .75.75v6.75a.75.75 0 0 1-1.5 0v-6.75a.75.75 0 0 1 .75-.75ZM9 12.75a.75.75 0 0 0-1.5 0v6.75a.75.75 0 0 0 1.5 0v-6.75Z"
                  clipRule="evenodd"
                />
                <path d="M12 7.875a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z" />
              </svg>
              <h3 className="text-3xl font-bold text-amber-200 sm:text-4xl lg:text-5xl" style={{ fontFamily: '"Sacramento", cursive' }}>
                Akad &amp; Resepsi
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
              <div className="desc flex w-full flex-col items-center justify-center gap-1 rounded-lg border-y border-amber-200/25 bg-stone-900/45 px-2 py-3 sm:p-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-amber-300 sm:h-10 sm:w-10">
                  <path d="M12 11.993a.75.75 0 0 0-.75.75v.006c0 .414.336.75.75.75h.006a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75H12ZM12 16.494a.75.75 0 0 0-.75.75v.005c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H12ZM8.999 17.244a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.006ZM7.499 16.494a.75.75 0 0 0-.75.75v.005c0 .414.336.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H7.5ZM13.499 14.997a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.005a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.005ZM14.25 16.494a.75.75 0 0 0-.75.75v.006c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75h-.005ZM15.75 14.995a.75.75 0 0 1 .75-.75h.005a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75H16.5a.75.75 0 0 1-.75-.75v-.006ZM13.498 12.743a.75.75 0 0 1 .75-.75h2.25a.75.75 0 1 1 0 1.5h-2.25a.75.75 0 0 1-.75-.75ZM6.748 14.993a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z" />
                  <path
                    fillRule="evenodd"
                    d="M18 2.993a.75.75 0 0 0-1.5 0v1.5h-9V2.994a.75.75 0 1 0-1.5 0v1.497h-.752a3 3 0 0 0-3 3v11.252a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3V7.492a3 3 0 0 0-3-3H18V2.993ZM3.748 18.743v-7.5a1.5 1.5 0 0 1 1.5-1.5h13.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-13.5a1.5 1.5 0 0 1-1.5-1.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-xs font-semibold text-amber-100 sm:text-base">Ahad Resepsi</p>
                <p className="text-[11px] leading-tight text-stone-300 sm:text-sm">27 Desember 2026</p>
              </div>

              <div className="desc flex w-full flex-col items-center justify-center gap-1 rounded-lg border-y border-amber-200/25 bg-stone-900/45 px-2 py-3 sm:p-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-7 w-7 text-amber-300 sm:h-10 sm:w-10">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                <p className="text-xs font-semibold text-amber-100 sm:text-base">10.00 WIB</p>
                <p className="text-[11px] leading-tight text-stone-300 sm:text-sm">Sampai Selesai</p>
              </div>
            </div>

            <div className="address mt-1 text-sm text-stone-300 sm:text-base lg:text-lg">
              <strong className="text-amber-100">Kediaman Mempelai Wanita</strong>
              <p className="mt-1 text-xs leading-relaxed text-stone-300 sm:text-sm lg:text-base">Dusun Sumedangan, Desa Purwadana, Telukjambe Timur, Karawang</p>

              <a
                href="https://maps.app.goo.gl/6S9krmDcTKTnauKT8"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-amber-200/40 bg-amber-300/90 px-5 py-2.5 text-xs font-semibold text-stone-900 shadow-md transition-all hover:scale-105 hover:bg-amber-200 sm:text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-stone-900">
                  <path
                    fillRule="evenodd"
                    d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    clipRule="evenodd"
                  />
                </svg>
                Buka Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
