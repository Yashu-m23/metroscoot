import { Link } from 'react-router-dom';
import appStoreBadgeUrl from '@/assets/icons/app-store-badge.svg';
import googlePlayBadgeUrl from '@/assets/icons/google-play-badge.svg';
import whatsappIconUrl from '@/assets/icons/whatsapp.svg';
import phoneIconUrl from '@/assets/icons/phone.svg';

interface FooterProps {
  categories: string[];
}

export const Footer = ({ categories }: FooterProps) => {
  return (
    <footer className="mt-16 bg-[#CDBAFF] text-white">
      <div className="mx-auto max-w-6xl px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h3 className="text-3xl font-bold">SHOPHUB</h3>
            <div className="mt-8 space-y-6">
              <div>
                <h4 className="text-lg font-semibold">Contact Us</h4>
                <div className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <img src={whatsappIconUrl} alt="" aria-hidden="true" className="h-6 w-6" />
                    <div>
                      <p>Whats App</p>
                      <p className="text-sm">+1 202-918-2132</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src={phoneIconUrl} alt="" aria-hidden="true" className="h-6 w-6" />
                    <div>
                      <p>Call Us</p>
                      <p className="text-sm">+1 202-918-2132</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Download App</h4>
                <div className="mt-4 flex gap-4">
                  <img src={appStoreBadgeUrl} alt="Download on the App Store" className="h-11" />
                  <img src={googlePlayBadgeUrl} alt="Get it on Google Play" className="h-11" />
                </div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Most Popular Categories</h4>
            <div className="mt-6 space-y-3">
              {categories.map(category => (
                <Link
                  key={category}
                  to={`/category/${category.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block text-sm text-white/90"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Customer Services</h4>
            <div className="mt-6 space-y-3 text-sm text-white/90">
              <p>About Us</p>
              <p>Terms &amp; Conditions</p>
              <p>FAQ</p>
              <p>Privacy Policy</p>
              <p>E-waste Policy</p>
              <p>Cancellation &amp; Return Policy</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
