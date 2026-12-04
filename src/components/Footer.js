import Image from "next/image";

function Footer() {
  return (
<footer className="site-footer">

  <div className="relative max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-center items-center gap-4">
    <div className="flex flex-wrap justify-center items-center gap-6">

      {/* Portfolio Link */}
      <a
        href="https://react-td-portfolio.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 text-gray-400 uppercase tracking-widest font-serif"
      >
        <Image
          src="/mammal.svg"
          alt="Mammal"
          width={18}
          height={18}

        />
        <span >
          sifzerda
        </span>
      </a>

      {/* Github Link */}
      <a
        href="https://github.com/sifzerda/next-horror"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 text-gray-400 uppercase tracking-widest font-serif"
      >
        <Image
          src="/github.svg"
          alt="Github"
          width={16}
          height={16}

        />
        <span >
          2025
        </span>
      </a>

    </div>
  </div>
</footer>
  );
}

export default Footer;