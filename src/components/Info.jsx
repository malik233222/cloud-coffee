import { cafe } from '../data/works';

export default function Info() {
  return (
    <footer id="unvan" className="wall-bg scroll-mt-4 text-cloud" aria-labelledby="unvan-basliq">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_1fr_1fr] md:px-10 md:py-20">
        <div>
          <h2 id="unvan-basliq" className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">Sərgi ünvanı</h2>
          <p className="mt-4 max-w-sm font-sans text-[17px] leading-relaxed text-cloud/85">{cafe.address}</p>
          <a href={cafe.maps} target="_blank" rel="noopener" className="btn btn-light mt-6 inline-flex font-sans text-[15px]">
            Xəritədə aç
          </a>
        </div>
        <div className="font-sans text-[15px]">
          <h3 className="font-serif text-xl">Sərgi saatları</h3>
          <p className="mt-3 leading-relaxed text-cloud/85">
            Hər gün, gecə-gündüz. Biz bağlanmırıq, ona görə qapıda «bağlıdır» yazısını axtarmayın.
          </p>
        </div>
        <div className="font-sans text-[15px]">
          <h3 className="font-serif text-xl">Əlaqə</h3>
          <p className="mt-3">
            <a className="link-u" href={`tel:${cafe.phone}`}>{cafe.phoneDisplay}</a>
          </p>
          <p className="mt-1">
            <a className="link-u" href={`https://wa.me/${cafe.whatsapp}`} target="_blank" rel="noopener">WhatsApp-da yaz</a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-cloud/15 px-6 py-6 font-sans text-[13px] text-cloud/60 md:px-10">
        © {new Date().getFullYear()} Cloud Coffee Bar, Ağ Şəhər. Sərgidəki bütün əsərləri içmək olar.
      </div>
    </footer>
  );
}
