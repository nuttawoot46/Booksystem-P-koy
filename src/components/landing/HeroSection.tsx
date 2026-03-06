import Image from "next/image";

export function HeroSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary text-xs font-bold uppercase tracking-wider w-fit">
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
            Employee Resource Center
          </div>
          <h1 className="text-black-500 text-2xl md:text-3xl font-black leading-tight">
            ระบบเบิกหนังสือ
          </h1>
          <p className="text-grey-600 text-lg md:text-xl max-w-xl leading-relaxed">
            เสริมสร้างทักษะและจุดประกายไอเดียใหม่ๆ เลือกหนังสือที่ต้องการจากคลังของเรา
            และลงทะเบียนเพื่อรับหนังสือได้ทันที
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              className="bg-primary text-white px-8 py-4 rounded-[10px] font-bold text-lg hover:bg-primary-600 hover:shadow-lg hover:shadow-primary/30 transition-all"
              href="#catalog"
            >
              ดูหนังสือทั้งหมด
            </a>
            <a
              className="bg-grey-100 text-grey-700 px-8 py-4 rounded-[10px] font-bold text-lg hover:bg-grey-200 transition-all"
              href="#suggest"
            >
              แนะนำเล่มใหม่
            </a>
          </div>
        </div>
        <div className="flex-1 w-full relative">
          <div className="aspect-video rounded-[12px] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQS2i2XBtJFz46cDGpJiDHfFP7NrMB80uKMclc6oAvcJwSs1y3rKguw8wBVPIBCCnMJ_FstTA6BHA9cyeHr6Hsx_iRo7GuFFK1A1qfhwXHe_8ROhyLBTT-Gem7RI0bsO98iyJcy8YDGchZwsHAzzWzYY2XRPKIABo8rroqYHaxWiGQ597T4_6FgNEotUEchcICKHhVzroCv-er49LIM-2JDzomq6NTzIrhxxi5I3QUAvmSZf0VuG-00fAk4O9URZrBe96adryedgie"
              alt="Modern office library"
              width={800}
              height={450}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
