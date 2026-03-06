import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-white border-t border-grey-200 py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <Image
              src="https://i.ibb.co/4wdW4yvd/ICP-ladda-logo-01-Copy.png"
              alt="ICP Ladda"
              width={100}
              height={34}
              className="h-8 w-auto"
            />
          </div>
          <p className="text-grey-500 text-sm">
            &copy; {new Date().getFullYear()} ICP Ladda Co., Ltd. ระบบเบิกหนังสือบริษัท
          </p>
        </div>
        <div className="flex gap-10">
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm text-black-500">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <a className="text-grey-500 text-sm hover:text-primary transition-colors" href="#">
                วิธีใช้งาน
              </a>
              <a className="text-grey-500 text-sm hover:text-primary transition-colors" href="#">
                นโยบายความเป็นส่วนตัว
              </a>
              <a className="text-grey-500 text-sm hover:text-primary transition-colors" href="#">
                ติดต่อฝ่ายสนับสนุน
              </a>
            </nav>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm text-black-500">Support</h4>
            <p className="text-grey-500 text-sm">support@icpladda.com</p>
            <p className="text-grey-500 text-sm">Ext. 4040</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
