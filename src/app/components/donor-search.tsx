import { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Search, Filter, Droplet } from "lucide-react";

export interface SearchFilters {
  bloodType: string;
  city: string;
  availableOnly: boolean;
}

interface DonorSearchProps {
  onSearch: (filters: SearchFilters) => void;
}

export function DonorSearch({ onSearch }: DonorSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    bloodType: "",
    city: "",
    availableOnly: false,
  });

  const handleFilterChange = (
    key: keyof SearchFilters,
    value: string | boolean
  ) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  const bloodTypes = [
    { value: "all", label: "All Blood Types", icon: "🩸" },
    { value: "O+", label: "O+", icon: "🔴" },
    { value: "O-", label: "O-", icon: "⭕" },
    { value: "A+", label: "A+", icon: "🅰️" },
    { value: "A-", label: "A-", icon: "🅰️" },
    { value: "B+", label: "B+", icon: "🅱️" },
    { value: "B-", label: "B-", icon: "🅱️" },
    { value: "AB+", label: "AB+", icon: "🆎" },
    { value: "AB-", label: "AB-", icon: "🆎" },
  ];

  return (
    <div className="bg-gradient-to-br from-white to-red-50/30 rounded-2xl shadow-xl border-2 border-red-100 p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl p-3 shadow-lg">
            <Search className="size-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Find Blood Donors
            </h3>
            <p className="text-sm text-gray-600">
              Search by blood type and location
            </p>
          </div>
        </div>
        <Filter className="size-5 text-gray-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Blood Type */}
        <div className="space-y-3">
          <Label
            htmlFor="search-blood-type"
            className="flex items-center gap-2 text-base font-medium"
          >
            <Droplet className="size-4 text-red-500" />
            Blood Type
          </Label>

          <Select
            value={filters.bloodType || "all"}
            onValueChange={(value: string) =>
              handleFilterChange(
                "bloodType",
                value === "all" ? "" : value
              )
            }
          >
            <SelectTrigger
              id="search-blood-type"
              className="h-12 border-2 bg-white hover:border-red-300 transition-colors"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {bloodTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  <span className="flex items-center gap-2">
                    <span>{type.icon}</span>
                    <span>{type.label}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* City */}
        <div className="space-y-3">
          <Label
            htmlFor="search-city"
            className="flex items-center gap-2 text-base font-medium"
          >
            <svg
              className="size-4 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            City / Location
          </Label>

          <Input
            id="search-city"
            value={filters.city}
            onChange={(e) =>
              handleFilterChange("city", e.target.value)
            }
            placeholder="Enter city name..."
            className="h-12 border-2 bg-white focus:border-red-500 transition-colors"
          />
        </div>

        {/* Availability */}
        <div className="space-y-3">
          <Label
            htmlFor="search-availability"
            className="flex items-center gap-2 text-base font-medium"
          >
            <svg
              className="size-4 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Availability
          </Label>

          <Select
            value={filters.availableOnly ? "available" : "all"}
            onValueChange={(value: string) =>
              handleFilterChange(
                "availableOnly",
                value === "available"
              )
            }
          >
            <SelectTrigger
              id="search-availability"
              className="h-12 border-2 bg-white hover:border-red-300 transition-colors"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                <span className="flex items-center gap-2">
                  <span>👥</span>
                  <span>All Donors</span>
                </span>
              </SelectItem>
              <SelectItem value="available">
                <span className="flex items-center gap-2">
                  <span>✅</span>
                  <span>Available Now</span>
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 p-4 rounded-lg border border-blue-200">
        <svg
          className="size-5 text-blue-500 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p>
          Use filters to find donors matching your requirements. Results update automatically.
        </p>
      </div>
    </div>
  );
}
