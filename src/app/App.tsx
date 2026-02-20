import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";

import { HeroSection } from "./components/hero-section";
import { DonorRegistrationForm } from "./components/donor-registration-form";
import { DonorSearch, SearchFilters } from "./components/donor-search";
import { DonorList } from "./components/donor-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Toaster } from "./components/ui/sonner";
import { Search, UserPlus, Heart, TrendingUp } from "lucide-react";

interface Donor {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodType: string;
  age: number;
  city: string;
  state: string;
  lastDonation: string;
  availableNow: boolean;
  registeredDate: string;
}

export default function App() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>([]);

  // 🔥 FETCH DONORS FROM FIREBASE (Realtime)
  useEffect(() => {
    const donorsRef = ref(db, "donors");

    onValue(donorsRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const donorList = Object.entries(data).map(
          ([key, value]: any) => ({
            id: key,
            ...value,
          })
        ) as Donor[];

        setDonors(donorList);
        setFilteredDonors(donorList);
      } else {
        setDonors([]);
        setFilteredDonors([]);
      }
    });
  }, []);

  // 🔍 SEARCH FILTER
  const handleSearch = (filters: SearchFilters) => {
    let filtered = [...donors];

    if (filters.bloodType && filters.bloodType !== "all") {
      filtered = filtered.filter(
        (donor) => donor.bloodType === filters.bloodType
      );
    }

    if (filters.city) {
      filtered = filtered.filter((donor) =>
        donor.city.toLowerCase().includes(filters.city.toLowerCase())
      );
    }

    if (filters.availableOnly) {
      filtered = filtered.filter((donor) => donor.availableNow);
    }

    setFilteredDonors(filtered);
  };

  const availableDonorsCount = donors.filter(
    (d) => d.availableNow
  ).length;

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-red-50/20">
      <HeroSection />

      {/* Info Banner */}
      <div className="bg-linear-to-r from-red-600 to-pink-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <Heart className="size-5 fill-current" />
              <span className="text-sm font-medium">
                Every 2 seconds someone needs blood
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-5" />
              <span className="text-sm font-medium">
                {availableDonorsCount} donors available right now
              </span>
            </div>
            <div className="flex items-center gap-2">
              <UserPlus className="size-5" />
              <span className="text-sm font-medium">
                Join {donors.length}+ registered donors
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16" id="search">
        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12 h-14 bg-white border-2 border-red-100 shadow-lg">
            <TabsTrigger
              value="search"
              className="data-[state=active]:bg-linear-to-r data-[state=active]:from-red-600 data-[state=active]:to-pink-600 data-[state=active]:text-white text-base font-medium"
            >
              <Search className="size-4 mr-2" />
              Find Donors
            </TabsTrigger>

            <TabsTrigger
              value="register"
              className="data-[state=active]:bg-linear-to-r data-[state=active]:from-red-600 data-[state=active]:to-pink-600 data-[state=active]:text-white text-base font-medium"
              id="register"
            >
              <UserPlus className="size-4 mr-2" />
              Register
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-8">
            <DonorSearch onSearch={handleSearch} />

            <div className="mt-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  Available Donors
                  <span className="ml-3 text-red-600">
                    ({filteredDonors.length})
                  </span>
                </h2>

                {filteredDonors.length > 0 && (
                  <div className="text-sm text-gray-500">
                    Showing {filteredDonors.length} of {donors.length} donors
                  </div>
                )}
              </div>

              <DonorList donors={filteredDonors} />
            </div>
          </TabsContent>

          <TabsContent value="register" className="pt-4">
            <DonorRegistrationForm />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                <div className="bg-red-600 rounded-lg p-2">
                  <Heart className="size-6 fill-current" />
                </div>
                <span className="text-xl font-bold">BloodLink</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting donors with those in need. Every donation saves up to three lives.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#search" className="hover:text-white transition-colors">Find Donors</a></li>
                <li><a href="#register" className="hover:text-white transition-colors">Register</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Emergency</h4>
              <p className="text-gray-400 text-sm mb-2">Need blood urgently?</p>
              <a href="tel:1-800-RED-CROSS" className="text-red-400 hover:text-red-300 font-medium text-lg">
                1-800-RED-CROSS
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2026 BloodLink. Saving lives together. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Toaster position="top-right" richColors />
    </div>
  );
}
