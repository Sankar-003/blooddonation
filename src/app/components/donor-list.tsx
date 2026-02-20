import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Droplet, MapPin, Phone, Mail, Calendar, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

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

interface DonorListProps {
  donors: Donor[];
}

const bloodTypeColors: Record<string, string> = {
  "O+": "from-red-500 to-red-600",
  "O-": "from-orange-500 to-orange-600",
  "A+": "from-pink-500 to-pink-600",
  "A-": "from-rose-500 to-rose-600",
  "B+": "from-purple-500 to-purple-600",
  "B-": "from-violet-500 to-violet-600",
  "AB+": "from-blue-500 to-blue-600",
  "AB-": "from-indigo-500 to-indigo-600",
};

export function DonorList({ donors }: DonorListProps) {
  const handleContact = (donor: Donor) => {
    toast.success(`Contacting ${donor.name}`, {
      description: `Phone: ${donor.phone} • Email: ${donor.email}`,
      duration: 5000,
    });
  };

  if (donors.length === 0) {
    return (
      <div className="text-center py-20 bg-gradient-to-br from-gray-50 to-red-50/30 rounded-2xl border-2 border-dashed border-gray-300">
        <div className="bg-gradient-to-br from-gray-200 to-gray-300 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <Droplet className="size-12 text-gray-400" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Donors Found</h3>
        <p className="text-gray-500 mb-1">We couldn't find any donors matching your criteria</p>
        <p className="text-sm text-gray-400">Try adjusting your search filters or check back later</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {donors.map((donor) => (
        <Card 
          key={donor.id} 
          className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-red-200 hover:-translate-y-1 bg-white overflow-hidden"
        >
          <CardContent className="p-0">
            {/* Header with gradient */}
            <div className={`bg-gradient-to-br ${bloodTypeColors[donor.bloodType] || "from-gray-500 to-gray-600"} p-6 relative overflow-hidden`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border-2 border-white/30">
                    <Droplet className="size-6 text-white fill-current" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{donor.name}</h3>
                    <Badge
                      variant={donor.availableNow ? "default" : "secondary"}
                      className={`mt-1 ${donor.availableNow ? "bg-green-500 hover:bg-green-600" : "bg-gray-500"} border-0`}
                    >
                      {donor.availableNow ? (
                        <><CheckCircle className="size-3 mr-1" />Available</>
                      ) : (
                        <><Clock className="size-3 mr-1" />Unavailable</>
                      )}
                    </Badge>
                  </div>
                </div>
                <div className="bg-white text-gray-900 px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                  {donor.bloodType}
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-colors">
                  <div className="bg-red-50 rounded-lg p-2">
                    <MapPin className="size-4 text-red-500" />
                  </div>
                  <span className="font-medium">
                    {donor.city}
                    {donor.state && `, ${donor.state}`}
                  </span>
                </div>
                
                <div className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-colors">
                  <div className="bg-blue-50 rounded-lg p-2">
                    <Phone className="size-4 text-blue-500" />
                  </div>
                  <span className="font-medium">{donor.phone}</span>
                </div>
                
                <div className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-colors">
                  <div className="bg-purple-50 rounded-lg p-2">
                    <Mail className="size-4 text-purple-500" />
                  </div>
                  <span className="font-medium truncate">{donor.email}</span>
                </div>
                
                {donor.lastDonation && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="bg-orange-50 rounded-lg p-2">
                      <Calendar className="size-4 text-orange-500" />
                    </div>
                    <span className="text-xs">
                      Date Of Birth: {new Date(donor.lastDonation).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                )}
              </div>

              <Button
                onClick={() => handleContact(donor)}
                className={`w-full h-12 font-medium transition-all duration-200 ${
                  donor.availableNow
                    ? "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 shadow-lg hover:shadow-xl"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                <Phone className="size-4 mr-2" />
                Contact Donor
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
