import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner";
import { Droplet, User, Mail, Phone, MapPin, Calendar } from "lucide-react";

import { ref, push } from "firebase/database";
import { db } from "../../firebase";

export function DonorRegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bloodType: "",
    age: "",
    city: "",
    state: "",
    lastDonation: "",
    availableNow: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.bloodType ||
      !formData.city
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const donor = {
        ...formData,
        age: parseInt(formData.age) || 0,
        registeredDate: new Date().toISOString(),
      };

      await push(ref(db, "donors"), donor);

      toast.success("🎉 Successfully registered as a donor!", {
        description: "Thank you for joining our lifesaving community!",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        bloodType: "",
        age: "",
        city: "",
        state: "",
        lastDonation: "",
        availableNow: true,
      });
    } catch (error) {
      toast.error("Failed to register donor");
      console.error(error);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto border-0 shadow-2xl bg-white/80 backdrop-blur">
      <CardHeader className="text-center space-y-4 pb-8">
        <div className="mx-auto bg-gradient-to-br from-red-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
          <Droplet className="size-8 text-white" />
        </div>
        <CardTitle className="text-3xl">Become a Lifesaver</CardTitle>
        <CardDescription className="text-base">
          Register as a blood donor and join our community of heroes making a
          real difference.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="size-4 text-gray-500" />
                Full Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="size-4 text-gray-500" />
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="john@example.com"
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="size-4 text-gray-500" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label htmlFor="age" className="flex items-center gap-2">
                <User className="size-4 text-gray-500" />
                Age
              </Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
                min="18"
                max="65"
              />
            </div>

            {/* Blood Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Droplet className="size-4 text-gray-500" />
                Blood Type *
              </Label>
              <Select
                value={formData.bloodType}
                onValueChange={(value: string) =>
                  setFormData({ ...formData, bloodType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Last Donation */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="size-4 text-gray-500" />
                Date Of Birth
              </Label>
              <Input
                type="date"
                value={formData.lastDonation}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    lastDonation: e.target.value,
                  })
                }
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <MapPin className="size-4 text-gray-500" />
                City *
              </Label>
              <Input
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                required
              />
            </div>

            {/* State */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <MapPin className="size-4 text-gray-500" />
                State
              </Label>
              <Input
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
              />
            </div>
          </div>

          {/* Availability */}
          <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg border-2 border-red-100">
            <Checkbox
              checked={formData.availableNow}
              onCheckedChange={(checked: boolean) =>
                setFormData({
                  ...formData,
                  availableNow: checked as boolean,
                })
              }
            />
            <Label className="cursor-pointer font-medium text-gray-700">
              I am available to donate blood right now
            </Label>
          </div>

          <Button
            type="submit"
            className="w-full h-14 text-lg bg-gradient-to-r from-red-600 to-pink-600"
          >
            <Droplet className="size-5 mr-2" />
            Register as a Donor
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
