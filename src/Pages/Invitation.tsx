import img1 from '../assets/583147606_887165693820065_7387640494509567267_n.jpg';
import img2 from '../assets/583690689_887169030486398_4055874767457280070_n.jpg';
import img3 from '../assets/583786421_887166570486644_6074794653035467575_n.jpg';
import img4 from '../assets/583888875_887165063820128_486855064376558337_n (1).jpg';
import img5 from '../assets/583888875_887165063820128_486855064376558337_n copy.jpg';
import img6 from '../assets/583888875_887165063820128_486855064376558337_n.jpg';
import img7 from '../assets/583948557_887167223819912_3796183973850652392_n.jpg';
import img8 from '../assets/584078159_887166100486691_476446216986813098_n.jpg';
import img9 from '../assets/584128268_887165553820079_6891397416323509754_n.jpg';
import img10 from '../assets/584373832_887168507153117_1871935754069988908_n.jpg';
import img11 from '../assets/584511590_887165597153408_6225088275700655194_n.jpg';
import img12 from '../assets/584517106_887166273820007_7620472921062538351_n.jpg';
import img13 from '../assets/584723020_887169423819692_2399697845694823005_n.jpg';
import img14 from '../assets/584739677_887166610486640_7657409419973066668_n.jpg';
import img15 from '../assets/584753148_887165520486749_6202722907700115851_n.jpg';
import img16 from '../assets/584886553_887165287153439_6053092154707989364_n.jpg';
import img17 from '../assets/584978331_887167680486533_6624114183054958798_n.jpg';
import img18 from '../assets/585296388_887164967153471_2111705557315138712_n.jpg';
import img19 from '../assets/585322268_887167067153261_2850076589185919445_n.jpg';
import img20 from '../assets/585342882_887165260486775_1799085178499269588_n.jpg';
import img21 from '../assets/585347481_887168670486434_2912675466902540321_n.jpg';
import img22 from '../assets/585361194_887169377153030_6460329156894475283_n.jpg';
import img23 from '../assets/585398206_887167807153187_7053830563703450957_n.jpg';
import boatImg from '../assets/boat.jpg';

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22, img23, boatImg];

export default function Invitation() {
  return (
    <section className="w-full h-dvh pt-20">
      <div className="flex flex-col flex-1 items-center gap-4 space-y-4">
        <p className="text-4xl moulpali-regular font-bold">សិរីមង្គល</p>
        <p className="text-4xl moulpali-regular font-bold">អាពាហ៍ពិពាហ៍</p>

        <div className="relative w-64">
          <img src="/frame.webp" alt="" />
          {/* Center names */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-12">
            <div className="flex flex-col gap-4">
              <p className="text-3xl metal-regular-bold text-left">ឧត្តម</p>
              <p className="text-xl metal-regular-bold text-center">ជាគូនិង</p>
              <p className="text-3xl metal-regular-bold text-right">លីណា</p>
            </div>
          </div>

          {/* Left side */}
          <div className="absolute bottom-4 -left-[150px] transform translate-y-1/2 flex flex-col gap-2">
            <p className="text-xl metal-regular text-center">កូនប្រុសនាម</p>
            <p className="text-2xl moul-regular font-semibold text-center">ឆេង</p>
            <p className="text-2xl moul-regular font-semibold text-center">សម្បត្តិឧត្តម</p>
          </div>

          {/* Right side */}
          <div className="absolute bottom-4 -right-[120px] transform translate-y-1/2 flex flex-col gap-2">
            <p className="text-xl metal-regular text-center">កូនស្រីនាម</p>
            <p className="text-2xl moul-regular font-semibold text-center">គង់</p>
            <p className="text-2xl moul-regular font-semibold text-center">លីណា</p>
          </div>
        </div>

        <div className="container mx-auto px-4 w-full max-w-6xl py-20">
          <p className="text-xl metal-regular font-semibold text-center mb-8">កម្រងរូបភាព</p>
          
          {/* Pinterest-style masonry grid */}
          <div className="masonry-grid mt-16">
            {images.map((img, index) => (
              <div key={index} className="masonry-item">
                <img src={img} alt={`Photo ${index + 1}`} />
                <div className="photo-overlay">
                  <p className="text-lg font-semibold khmer-title">ស្នេហារបស់យើង</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
