import { Droplet, Heart, Users, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-red-50 to-pink-50">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium">
              <Heart className="size-4 fill-current" />
              <span>Save Lives. Donate Blood.</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl leading-tight">
              <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent font-bold">
                Every Drop
              </span>
              <br />
              <span className="text-gray-900">Makes a Difference</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Join thousands of heroes in our community. Connect with donors, save lives, and make an impact that lasts forever.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#register"
                className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                <Droplet className="size-5" />
                Become a Donor
              </a>
              <a
                href="#search"
                className="bg-white text-red-600 px-8 py-4 rounded-full font-medium border-2 border-red-200 hover:border-red-300 hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                Find Donors
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-red-600">
                  <Users className="size-5" />
                </div>
                <div className="text-3xl font-bold text-gray-900">10,000+</div>
                <div className="text-sm text-gray-600">Active Donors</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-red-600">
                  <Heart className="size-5" />
                </div>
                <div className="text-3xl font-bold text-gray-900">5,000+</div>
                <div className="text-sm text-gray-600">Lives Saved</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-red-600">
                  <Award className="size-5" />
                </div>
                <div className="text-3xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative z-10 hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-pink-400 rounded-3xl transform rotate-6"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1683791895200-201c0c40310f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9vZCUyMGRvbmF0aW9uJTIwbWVkaWNhbCUyMGhlbHB8ZW58MXx8fHwxNzcxMjU3MzA2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Blood donation"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
