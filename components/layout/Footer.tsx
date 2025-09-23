import Image from "next/image";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col">
      {/* Top green bar */}
      <div className="bg-[#34967C] text-[#34967C] border-[#34967C] h-5"></div>

      {/* Main content */}
      <div className="bg-[#222222] flex flex-row justify-between p-8">
        {/* Logo + description */}
        <div className="flex flex-col ml-8">
          <Image
            src="assets/svgs/alxlogowhite.svg"
            alt="alx logo"
            width={30}
            height={30}
            className="mb-4"
          />
          <p className="max-w-md text-white text-md">
            ALX is a platform where travelers can discover and book unique,
            comfortable, and affordable lodging options worldwide. From cozy
            city apartments and tranquil countryside retreats to exotic
            beachside villas, ALX connects you with the perfect place to stay
            for any trip.
          </p>
        </div>

        {/* Links columns */}
        <div className="flex flex-row gap-32 mr-8">
          {/* Explore */}
          <div className="flex flex-col">
            <h4 className="text-white text-lg font-bold mb-4">Explore</h4>
            <ul className="space-y-6">
              <li>
                <Link href="#" className="text-white text-md">
                  Apartments in Dubai
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-md">
                  Hotels in New York
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-md">
                  Villa in Spain
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-md">
                  Mansion in Indonesia
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col">
            <h4 className="text-white text-lg font-bold mb-4">Company</h4>
            <ul className="space-y-6">
              <li>
                <Link href="#" className="text-white text-sm">
                  About us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-sm">
                  Career
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-sm">
                  Customers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-sm">
                  Brand
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div className="flex flex-col">
            <h4 className="text-white text-lg font-bold mb-4">Help</h4>
            <ul className="space-y-6">
              <li>
                <Link href="#" className="text-white text-md">
                  Apartments in Dubai
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-md">
                  Support
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-md">
                  Cancel Booking
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white text-md">
                  Refund Processes
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-[#222222]">
        <hr className="text-gray-500 opacity-20 ml-15 mr-15" />
      </div>

      {/* Bottom bar */}
      <div className="flex flex-row justify-between p-4 bg-[#222222]">
        <div className="ml-12">
          <p className="text-white text-md">
            Some hotels require you to cancel more than 24 hours before
            check-in. Details{" "}
            <Link href="#" className="text-[#34967C] border-[#34967C]">
              here
            </Link>
          </p>
        </div>
        <div className="mx-4 mr-12">
          <ul className="flex flex-row gap-25">
            <li>
              <Link href="#" className="text-white text-md">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white text-md">
                Policy Service
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white text-md">
                Cooking Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white text-md">
                Partners
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Minimal copyright strip */}
      <div className="bg-gray-100 p-4 text-center text-sm text-gray-600">
        &copy; {new Date().getFullYear()} ALX Listing App. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
